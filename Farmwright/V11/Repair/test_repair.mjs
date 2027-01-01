import fs from 'node:fs';
import assert from 'node:assert/strict';
const source=fs.readFileSync('Farmwright_V11_Lab_Repair.js','utf8');
const original=fs.readFileSync('qa_helper.js','utf8');
class Container{constructor(size){this.size=size;this.items=Array(size).fill(undefined)}get emptySlotsCount(){return this.items.filter(i=>!i).length}setItem(i,item){assert(i>=0&&i<this.size);this.items[i]=item}}
function run(src){
 let handler,placeCount=0,writeCount=0;
 const messages=[],blocks=new Map(),inventory=new Container(36),tags=new Set(),resolved=[];
 const key=p=>[p.x,p.y,p.z].join(',');
 const dim={id:'minecraft:overworld',containsBlock:()=>false,getBlock(p){const k=key(p);if(!blocks.has(k))blocks.set(k,{typeId:'minecraft:air',setPermutation(v){this.typeId=v.id;writeCount++;if(v.id==='minecraft:chest')this.inventory=new Container(27)},getComponent(n){return this.inventory?{container:this.inventory}:undefined}});return blocks.get(k)}};
 class ItemStack{constructor(id,n=1){assert(!id.startsWith('reforge:'));this.typeId=id;this.amount=n;this.maxAmount=id.endsWith('_bucket')||id.endsWith('_sword')||id.startsWith('farmwright:')?1:64;assert(n<=this.maxAmount)}getComponent(n){if(n==='minecraft:durability')return {maxDurability:1561,damage:0}}}
 const BlockPermutation={resolve(id){resolved.push(id);if(id==='reforge:station')throw Error('Failed to resolve block "reforge:station".');return {id}}};
 const p={isValid:true,location:{x:.5,y:-60,z:.5},dimension:dim,hasTag(t){return tags.has(t)},getComponent(){return{container:inventory}},setGameMode(){},teleport(){},addTag(t){tags.add(t)},sendMessage(m){messages.push(m)}};
 const world={structureManager:{place(id,d,o,opts){assert.equal(id,'farmwright:sugar_cane_farm_native_r0');placeCount++}},afterEvents:{playerSpawn:{subscribe(f){handler=f}}}};
 const system={runTimeout(f){f()}},GameMode={Survival:0},BlockVolume=class{};
 new Function('world','system','ItemStack','BlockPermutation','GameMode','BlockVolume',src.replace(/^import[^;]+;/,''))(world,system,ItemStack,BlockPermutation,GameMode,BlockVolume);
 handler({player:p,initialSpawn:true});handler({player:p,initialSpawn:true});
 return {messages,blocks,inventory,tags,resolved,placeCount,writeCount}
}
const bad=run(original);assert.equal(bad.writeCount,0);assert(bad.messages.some(m=>m.includes('Failed to resolve block "reforge:station"')));
const fixed=run(source);assert(!fixed.messages.some(m=>m.includes('Setup failed')));assert.equal(fixed.placeCount,1);assert.equal(fixed.tags.size,1);assert.equal(fixed.inventory.items.filter(i=>i?.typeId.startsWith('farmwright:')).length,11);
assert.equal([...fixed.blocks.values()].filter(b=>b.typeId==='farmwright:table').length,1);
assert.equal([...fixed.blocks.values()].filter(b=>b.typeId==='minecraft:chest').length,4);
assert(!fixed.resolved.some(i=>i.startsWith('reforge:')));
console.log('PASS reproduced exact missing-block failure in original; standalone setup creates table, four supply chests, eleven capsules, native demo; rejoin no duplication. Mock API, not Minecraft.');
