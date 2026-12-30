import assert from "node:assert/strict";
import fs from "node:fs";
let onTick,onInteract;
const players=[];
const world={getAllPlayers:()=>players,afterEvents:{playerInteractWithBlock:{subscribe:f=>onInteract=f}}};
const system={runInterval:f=>onTick=f,run:f=>f()};
class ItemStack{
 constructor(typeId,amount){Object.assign(this,{typeId,amount,durability:{damage:0,maxDurability:1561}})}
 getComponent(c){return c==="minecraft:durability"?this.durability:undefined}
}
const BlockPermutation={resolve:(id)=>id};
const GameMode={Survival:"Survival"};
function player(id){
 const slots=Array(36),blocks=new Map(),tags=new Set(),messages=[];
 const inv={size:36,get emptySlotsCount(){return slots.filter(Boolean).length===0?36:36-slots.filter(Boolean).length},getItem:i=>slots[i],setItem:(i,v)=>slots[i]=v};
 const dim={id:"minecraft:overworld",getBlock(loc){
   const k=JSON.stringify(loc);if(!blocks.has(k))blocks.set(k,{typeId:"minecraft:air",setPermutation(v){this.typeId=v}});return blocks.get(k)
 }};
 return {id,slots,blocks,tags,messages,location:{x:0.5,y:-60,z:0.5},dimension:dim,getComponent:()=>({container:inv}),hasTag:t=>tags.has(t),addTag:t=>tags.add(t),setGameMode(){},teleport(){},sendMessage:m=>messages.push(m),onScreenDisplay:{setActionBar(){},setTitle:t=>messages.push(t)}};
}
const code=fs.readFileSync("build/behavior_packs/Reforge_QA/scripts/main.js","utf8").replace(/^import[^\n]+\n/,"");
new Function("world","system","ItemStack","BlockPermutation","GameMode",code)(world,system,ItemStack,BlockPermutation,GameMode);
const p=player("one");players.push(p);onTick();
assert(p.hasTag("rfqa_ready_v1"));assert.equal(p.slots[0].typeId,"minecraft:diamond_sword");
assert.equal(p.slots[0].durability.damage,1170);assert([...p.blocks.values()].some(b=>b.typeId==="reforge:station"));
const before=p.slots[0];onTick();assert.equal(p.slots[0],before);
onInteract({player:p,block:{typeId:"reforge:station"},isFirstEvent:true});
onTick();assert(!p.hasTag("rfqa_passed_v1"));
onInteract({player:p,block:{typeId:"reforge:station"},isFirstEvent:true});
assert(p.hasTag("rfqa_unchanged_v1"));assert.equal(p.slots[0],before);
p.slots[0]=new ItemStack("minecraft:diamond",2);p.slots[1]=new ItemStack("minecraft:stick",1);
onTick();assert(p.hasTag("rfqa_passed_v1"));
const q=player("two");q.slots[0]=new ItemStack("minecraft:bread",1);players.push(q);onTick();
assert(!q.hasTag("rfqa_ready_v1"));assert.equal(q.slots[0].typeId,"minecraft:bread");assert.equal(q.blocks.size,0);
const r=player("three");players.push(r);onTick();r.slots[0]=new ItemStack("minecraft:diamond",1);r.slots[1]=new ItemStack("minecraft:stick",1);onTick();assert(!r.hasTag("rfqa_passed_v1"));assert(r.messages.some(t=>t.includes("CHECK:")));
console.log("PASS: mocked fixture, no duplicate, unchanged-on-retry, exact refund, incorrect refund rejected, nonempty inventory preserved.");
