import {world,system,ItemStack,BlockPermutation,GameMode,BlockVolume} from "@minecraft/server";
const TAG="farmwright_lab_v11_repair1";
const kit=["sugar_cane_farm_native","pumpkin_farm_native","kelp_farm_native","bone_meal_farm_native","honey_farm_native","iron_farm_native","sweet_berry_farm_native"];
const extras=["sugar_cane_farm_native_industrial","wool_farm_native_industrial","honeycomb_farm_native","wheat_farm_native"];
const caneCosts=[["minecraft:chest",1],["minecraft:copper_ingot",8],["minecraft:glass",1470],["minecraft:hopper",135],["minecraft:iron_ingot",16],["minecraft:lantern",10],["minecraft:lime_stained_glass",199],["minecraft:mud",32],["minecraft:observer",32],["minecraft:piston",32],["minecraft:polished_andesite",295],["minecraft:polished_deepslate",343],["minecraft:redstone",42],["minecraft:redstone_lamp",4],["minecraft:sea_lantern",14],["minecraft:stone_bricks",1306],["minecraft:sugar_cane",32],["minecraft:torch",4],["minecraft:water_bucket",2],["minecraft:waxed_copper",506]];
function put(dim,x,y,z,id){const b=dim.getBlock({x,y,z});if(!b)throw Error("Test lab area unloaded.");b.setPermutation(BlockPermutation.resolve(id));return b;}
function setup(p){
 if(!p.isValid||p.hasTag(TAG))return;
 const dim=p.dimension,c=p.getComponent("minecraft:inventory")?.container;
 if(dim.id!=="minecraft:overworld"||!c||c.emptySlotsCount!==c.size)throw Error("Use a fresh copy of the disposable lab.");
 const x=Math.floor(p.location.x),y=Math.floor(p.location.y),z=Math.floor(p.location.z);
 // Preflight every custom item and recipe before making any edits to the lab.
 BlockPermutation.resolve("farmwright:table");
 const capsules=[...kit,...extras].map(id=>{
  const name="farmwright:capsule_"+id;
  BlockPermutation.resolve(name);
  return new ItemStack(name,1);
 });
 const stacks=[];for(const [id,n] of caneCosts){for(let left=Number(n);left>0;){const q=Math.min(left,new ItemStack(String(id)).maxAmount);stacks.push(new ItemStack(String(id),q));left-=q;}}
 const hand=Math.max(0,stacks.length-4*27);
 if(hand+9+extras.length>c.size)throw Error("Recipe exceeds starter capacity.");
 const sword=new ItemStack("minecraft:diamond_sword");const dur=sword.getComponent("minecraft:durability");if(!dur)throw Error("Missing sword durability");dur.damage=Math.floor(dur.maxDurability*.75);
 for(let dx=-5;dx<=5;dx++)for(let dz=-5;dz<=5;dz++)for(let dy=-1;dy<=2;dy++)if(!dim.getBlock({x:x+dx,y:y+dy,z:z+dz}))throw Error("Lab hasn't loaded.");
 for(let dx=-5;dx<=5;dx++)for(let dz=-5;dz<=5;dz++){
  put(dim,x+dx,y-1,z+dz,Math.abs(dx)===5||Math.abs(dz)===5?"minecraft:sea_lantern":dx<0?"minecraft:polished_deepslate":"minecraft:stone_bricks");
  for(let dy=0;dy<=2;dy++)put(dim,x+dx,y+dy,z+dz,"minecraft:air");
 }
 const station=put(dim,x-2,y,z+2,"minecraft:crafting_table"),table=put(dim,x+2,y,z+2,"farmwright:table");
 if(station.typeId!=="minecraft:crafting_table"||table.typeId!=="farmwright:table")throw Error("Table registration failed.");
 const stocks=[[4,2],[4,4],[1,4],[4,0]].map(([dx,dz])=>put(dim,x+dx,y,z+dz,"minecraft:chest").getComponent("minecraft:inventory")?.container);
 if(stocks.some(s=>!s))throw Error("Supply chests unavailable.");
 c.setItem(0,sword);for(let i=0;i<kit.length;i++)c.setItem(i+1,capsules[i]);
 // All starter supplies were validated before construction.
 const available=stocks.reduce((n,box)=>n+(box?.size??0),0);
 if(hand!==Math.max(0,stacks.length-available))throw Error("Unexpected supply capacity.");
 for(let i=0;i<hand;i++)c.setItem(9+i,stacks[i]);
 for(let i=0;i<extras.length;i++)c.setItem(9+hand+i,capsules[kit.length+i]);
 let cursor=hand;for(const box of stocks)for(let j=0;j<box.size&&cursor<stacks.length;j++)box.setItem(j,stacks[cursor++]);
 c.setItem(8,new ItemStack("minecraft:bone_meal",64));p.selectedSlotIndex=0;p.setGameMode(GameMode.Survival);
 p.teleport({x:x+.5,y,z:z+.5},{facingLocation:{x:x+2.5,y:y+.5,z:z+2.5}});
 p.addTag(TAG);buildVanillaDemo(p,dim,x,y,z);
 p.sendMessage("§a[TEST LAB] Vanilla crafting table on the left; Farm Crafter table on the right. Tap the physical table. Use the Industrial/Standard button on a farm recipe to switch its size.");
 p.sendMessage("§e[TEST LAB] Eleven ready farm blocks in the hotbar and backpack, including kelp, honey, bone meal, iron, sweet berries and industrial sizes. Four nearby supply chests cover one extra Sugar Cane Farm; link them at the Farm Crafter.");
 p.sendMessage("§b[TEST LAB] Place on clear ground beyond the demo, simulation distance 6 or greater for industrial buildings, face away from the hub, remain outside until assembly finishes. Bone meal the cane once to see the observer, redstone bus and pistons. Then normal growth automatically repeats the harvest. For the largest farms use simulation distance 6 or higher. No script harvests anything.");
}
world.afterEvents.playerSpawn.subscribe(({player:p,initialSpawn})=>{if(initialSpawn)system.runTimeout(()=>{try{setup(p);}catch(e){try{p.sendMessage("§c[TEST LAB] Setup failed: "+String(e));}catch{}}},40);});


// Same packaged template used by the main deployment engine. No alternate
// staged or individually-scripted mechanism.
function buildVanillaDemo(p,dim,x,y,z){
 const origin={x:x+12,y,z:z+9},end={x:origin.x+36,y:y+13,z:origin.z+23};
 try{
  if(dim.containsBlock(new BlockVolume(origin,end),{excludeTypes:["minecraft:air"]},false))throw Error("Demo footprint obstructed");
  world.structureManager.place("farmwright:sugar_cane_farm_native_r0",dim,origin,{integrity:1,includeBlocks:true,includeEntities:false,waterlogged:false});
  p.sendMessage("§a[TEST LAB] Native structure loaded at "+origin.x+", "+origin.y+", "+origin.z+". Use bone meal and collect from the one front chest. No custom controller.");
 }catch(e){p.sendMessage("§e[TEST LAB] Demo could not load: "+String(e.message??e)+". Ready farm blocks remain available.");}
}
