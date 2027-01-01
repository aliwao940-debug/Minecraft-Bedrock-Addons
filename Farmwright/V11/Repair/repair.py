from pathlib import Path
import zipfile, json, struct, uuid, re, io, hashlib
from PIL import Image, ImageDraw, ImageFont
src=Path("qa_helper.js").read_text()
src=src.replace('farmwright_reforge_lab_v11','farmwright_lab_v11_repair1').replace('wheatCosts','caneCosts')
src=src.replace('BlockPermutation.resolve("reforge:station");BlockPermutation.resolve("farmwright:table");BlockPermutation.resolve("farmwright:capsule_sugar_cane_farm_native");','''// Preflight every custom item and recipe before making any edits to the lab.
 BlockPermutation.resolve("farmwright:table");
 const capsules=[...kit,...extras].map(id=>{
  const name="farmwright:capsule_"+id;
  BlockPermutation.resolve(name);
  return new ItemStack(name,1);
 });
 const stacks=[];for(const [id,n] of caneCosts){for(let left=Number(n);left>0;){const q=Math.min(left,new ItemStack(String(id)).maxAmount);stacks.push(new ItemStack(String(id),q));left-=q;}}
 const hand=Math.max(0,stacks.length-4*27);
 if(hand+9+extras.length>c.size)throw Error("Recipe exceeds starter capacity.");''')
src=src.replace('const station=put(dim,x-2,y,z+2,"reforge:station"),table=put(dim,x+2,y,z+2,"farmwright:table");','const station=put(dim,x-2,y,z+2,"minecraft:crafting_table"),table=put(dim,x+2,y,z+2,"farmwright:table");').replace('station.typeId!=="reforge:station"','station.typeId!=="minecraft:crafting_table"')
src=src.replace('new ItemStack("farmwright:capsule_"+kit[i],1)','capsules[i]').replace('new ItemStack("farmwright:capsule_"+extras[i],1)','capsules[kit.length+i]')
start=src.index(' // Exactly one additional wheat-farm recipe')
end=src.index(' for(let i=0;i<hand;i++)',start)
src=src[:start]+''' // All starter supplies were validated before construction.
 const available=stocks.reduce((n,box)=>n+(box?.size??0),0);
 if(hand!==Math.max(0,stacks.length-available))throw Error("Unexpected supply capacity.");
'''+src[end:]
src=src.replace('Reforge Table on the left; Farm Crafter table on the right.','Vanilla crafting table on the left; Farm Crafter table on the right.')
src=src.replace('x:x-1.5,y:y+.5,z:z+2.5','x:x+2.5,y:y+.5,z:z+2.5')
assert 'reforge' not in src.lower()
Path('Farmwright_V11_Lab_Repair.js').write_text(src)
qaid=str(uuid.uuid5(uuid.NAMESPACE_URL,'farmwright-v11-standalone-lab-repair-1'))
base=zipfile.ZipFile('broken.mcworld')
bplist=json.loads(base.read('world_behavior_packs.json'))
rplist=json.loads(base.read('world_resource_packs.json'))
helper=json.loads(base.read('behavior_packs/Combined_QA/manifest.json'))
helper['header'].update(name='Farmwright V11 | Standalone Test Lab',description='Independent disposable farm testing world',uuid=qaid,version=[1,0,1])
for m in helper['modules']:m.update(uuid=str(uuid.uuid5(uuid.UUID(qaid),m['type'])),version=[1,0,1])
helper['dependencies']=[dict(uuid=bplist[0]['pack_id'],version=bplist[0]['version']),dict(module_name='@minecraft/server',version='2.0.0')]
old=base.read('levelname.txt').strip();new=b'Farmwright V11 - Independent Industrial Test Lab'
dest='Farmwright_V11_Standalone_Test_World_FIXED.mcworld'
with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as out:
 for i in base.namelist():
  data=base.read(i)
  if i.startswith('behavior_packs/Combined_QA/') or i in ('world_behavior_packs.json','world_resource_packs.json','levelname.txt','QA_README.txt','world_icon.jpeg'):continue
  if i=='level.dat':
   v,n=struct.unpack('<II',data[:8]);a=data[8:];needle=struct.pack('<H',len(old))+old
   assert len(a)==n and a.count(needle)==1
   a=a.replace(needle,struct.pack('<H',len(new))+new)
   data=struct.pack('<II',v,len(a))+a
  out.writestr(i,data)
 out.writestr('levelname.txt',new+b'\n')
 out.writestr('world_behavior_packs.json',json.dumps([bplist[0],{'pack_id':qaid,'version':[1,0,1]}]))
 out.writestr('world_resource_packs.json',json.dumps([rplist[0]]))
 out.writestr('behavior_packs/Farmwright_Lab/manifest.json',json.dumps(helper))
 out.writestr('behavior_packs/Farmwright_Lab/scripts/main.js',src)
 out.writestr('QA_README.txt','Self-contained Farmwright V11 disposable test world. Both production packs are embedded unchanged. No Reforge dependency. Eleven farm blocks, Farm Crafter, material chests and native sugar cane demo. No separate add-on required. Actual in-game verification pending.')
 im=Image.open(io.BytesIO(base.read('resource_packs/Farmwright_RP/pack_icon.png'))).convert('RGB').resize((512,512))
 o=io.BytesIO();im.save(o,'JPEG',quality=90);out.writestr('world_icon.jpeg',o.getvalue())
with zipfile.ZipFile(dest) as z:
 assert z.testzip() is None
 manifests={json.loads(z.read(i))['header']['uuid']:json.loads(z.read(i))['header']['version'] for i in z.namelist() if i.endswith('/manifest.json')}
 for i in ('world_behavior_packs.json','world_resource_packs.json'):
  for p in json.loads(z.read(i)):assert manifests[p['pack_id']]==p['version']
 for i in z.namelist():
  if i.startswith(('resource_packs/Farmwright_RP/','behavior_packs/Farmwright_BP/')):assert z.read(i)==base.read(i)
 for i in z.namelist():
  if i.endswith('/manifest.json'):
   for dep in json.loads(z.read(i)).get('dependencies',[]):
    if 'uuid' in dep:assert manifests[dep['uuid']]==dep['version']
 assert z.read('behavior_packs/Farmwright_Lab/scripts/main.js').decode()==src
 custom_ids={json.loads(z.read(i))['minecraft:block']['description']['identifier'] for i in z.namelist() if i.startswith('behavior_packs/Farmwright_BP/blocks/') and i.endswith('.json')}
 for group in ('kit','extras'):
  for farm in json.loads(re.search(r'const '+group+r'=(\[.*?\]);',src).group(1)):assert 'farmwright:capsule_'+farm in custom_ids
 assert 'farmwright:table' in custom_ids
 assert 'behavior_packs/Farmwright_BP/structures/farmwright/sugar_cane_farm_native_r0.mcstructure' in z.namelist()
 print('PASS self-contained manifest/dependency closure, unchanged Farmwright pack bytes, all requested custom block IDs, native template present and valid zip')
print(dest,Path(dest).stat().st_size,hashlib.sha256(Path(dest).read_bytes()).hexdigest())
