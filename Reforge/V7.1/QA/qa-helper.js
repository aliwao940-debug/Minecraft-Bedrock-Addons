import { world, system, ItemStack, BlockPermutation, GameMode } from "@minecraft/server";
const STATION = "reforge:station";
const READY = "rfqa_ready_v1", PASSED = "rfqa_passed_v1", RETRY = "rfqa_unchanged_v1";
const attempts = new Map(), initialDamage = new Map(), lastStatus = new Map();
/** @param {import("@minecraft/server").Player} p */
const counts = (p) => {
  const inv = p.getComponent("minecraft:inventory")?.container;
  if (!inv) return undefined;
  let sword=0, diamond=0, stick=0, damage=0, other=0;
  for (let i=0;i<inv.size;i++){
    const a=inv.getItem(i); if(!a)continue;
    if(a.typeId==="minecraft:diamond_sword"){
      sword+=a.amount; damage=a.getComponent("minecraft:durability")?.damage??0;
    } else if(a.typeId==="minecraft:diamond") diamond+=a.amount;
    else if(a.typeId==="minecraft:stick") stick+=a.amount;
    else other+=a.amount;
  }
  return {sword,diamond,stick,damage,other};
};
/** @param {import("@minecraft/server").Player} p @param {string} s */
const say=(p,s)=>p.sendMessage("§2[Reforge QA] §r"+s);
/** @param {import("@minecraft/server").Dimension} d @param {number} x @param {number} y @param {number} z @param {string} name */
function setBlock(d,x,y,z,name){
  const b=d.getBlock({x,y,z});
  if(!b) throw Error("Area not loaded");
  b.setPermutation(BlockPermutation.resolve(name));
  return b;
}
/** @param {import("@minecraft/server").Player} p */
function initialize(p){
  if(p.hasTag(READY))return;
  const d=p.dimension;
  if(d.id!=="minecraft:overworld")return;
  const inv=p.getComponent("minecraft:inventory")?.container;
  if(!inv)return;
  if(inv.emptySlotsCount!==inv.size)throw Error("Fixture needs an empty inventory. Use a fresh copy of this QA world.");
  const stationPerm=BlockPermutation.resolve(STATION); // engine must recognize the actual released custom block
  const sword=new ItemStack("minecraft:diamond_sword",1);
  const dur=sword.getComponent("minecraft:durability");
  if(!dur||dur.maxDurability<2)throw Error("Durability component unavailable");
  dur.damage=Math.floor(dur.maxDurability*0.75);
  const x=Math.floor(p.location.x), y=Math.floor(p.location.y), z=Math.floor(p.location.z);
  // Validate every block before touching the disposable fixture.
  for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++)
    for(let dy=-1;dy<=2;dy++)
      if(!d.getBlock({x:x+dx,y:y+dy,z:z+dz}))throw Error("Area not loaded");
  for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++){
    const border=Math.abs(dx)===3||Math.abs(dz)===3;
    setBlock(d,x+dx,y-1,z+dz,border?"minecraft:sea_lantern":"minecraft:polished_deepslate");
    for(let dy=0;dy<=2;dy++)setBlock(d,x+dx,y+dy,z+dz,"minecraft:air");
  }
  const block=d.getBlock({x,y,z:z+2}); if(!block)throw Error("Table position unavailable");
  block.setPermutation(stationPerm);
  if(block.typeId!==STATION)throw Error("Recycler Table registration was not verified");
  p.setGameMode(GameMode.Survival);
  p.teleport({x:x+0.5,y,z:z+0.5},{facingLocation:{x:x+0.5,y:y+0.6,z:z+2.5}});
  inv.setItem(0,sword); p.selectedSlotIndex=0;
  const s=counts(p);
  if(!s||s.sword!==1||s.damage!==dur.damage||s.diamond!==0||s.stick!==0)throw Error("Could not verify damaged sword fixture");
  initialDamage.set(p.id,s.damage);
  p.addTag(READY);
  say(p,"§aPASS: real Recycler Table registered and placed; damaged sword ready ("+s.damage+" damage).");
  say(p,"Interact with the table while holding the sword. Select §bRecycle held stack§r; take a screenshot of the item-icon preview.");
  say(p,"First cancel the refund and close the table, then reopen it and confirm. Watch the chat for the actual inventory result.");
}
/** @param {import("@minecraft/server").Player} p */
function inspect(p){
  if(!p.hasTag(READY)||p.hasTag(PASSED))return;
  const s=counts(p); if(!s)return;
  const expected=initialDamage.get(p.id)??s.damage;
  if(s.sword===0&&s.diamond===2&&s.stick===1&&s.other===0){
    p.addTag(PASSED);
    const retry=p.hasTag(RETRY);
    say(p,"§aPASS: 1 damaged diamond sword consumed, exactly 2 diamonds + 1 stick returned.");
    say(p,retry?"§aPASS: inventory was intact before the later interaction.": "§eCancel check not recorded; refund itself passed.");
    p.onScreenDisplay.setTitle("§aREFORGE QA PASS",{subtitle:"2 diamonds + 1 stick; sword consumed",fadeInDuration:0,stayDuration:80,fadeOutDuration:10});
    return;
  }
  const unchanged=s.sword===1&&s.damage===expected&&s.diamond===0&&s.stick===0&&s.other===0;
  const status=unchanged?"§eQA: sword intact • cancel once, then confirm":"§cQA: unexpected inventory; inspect chat";
  if(!unchanged&&lastStatus.get(p.id)!=="changed"){
    say(p,"§cCHECK: swords="+s.sword+", diamonds="+s.diamond+", sticks="+s.stick+", other="+s.other+". If you moved/dropped items, this run is inconclusive.");
    lastStatus.set(p.id,"changed");
  }
  if(unchanged)lastStatus.set(p.id,"intact");
  p.onScreenDisplay.setActionBar(status);
}
world.afterEvents.playerInteractWithBlock.subscribe(e=>{
  if(e.block.typeId!==STATION||!e.isFirstEvent||!e.player.hasTag(READY))return;
  const p=e.player,n=attempts.get(p.id)??0;
  const s=counts(p), damage=initialDamage.get(p.id)??s?.damage;
  if(n>=1&&s?.sword===1&&s.damage===damage&&s.diamond===0&&s.stick===0&&s.other===0&&!p.hasTag(RETRY)){
    p.addTag(RETRY);
    system.run(()=>say(p,"§aPASS: inventory unchanged when the table was interacted with again. Now confirm the refund."));
  }
  attempts.set(p.id,n+1);
});
system.runInterval(()=>{
  for(const p of world.getAllPlayers()){
    try{
      if(!p.hasTag(READY)) initialize(p);
      else inspect(p);
    }catch(e){
      const message=e instanceof Error ? e.message : String(e);
      if(lastStatus.get(p.id)!==message){
        lastStatus.set(p.id,message);
        say(p,"§cSETUP ERROR: "+message);
      }
    }
  }
},40);
