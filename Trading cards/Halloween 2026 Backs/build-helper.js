
function walk(n){return[n,...('children'in n?n.children.flatMap(walk):[])];}
const created=[],changed=[],cardsOut=[];
const templateIds={Common:'1033:44029',Rare:'1033:45098',Elite:'1032:41977',Unique:'1033:45626'};
const badges={'Count Vampire':'937:45155','Masked Killer':'937:45157','Scarecrow':'937:45158','Undead Monster':'937:45156','Grim Reaper':'937:45153','Possessed Doll':'937:45152','Headless Horseman':'937:45151','Cursed Nun':'937:45154','Evil Clown':'937:45150','Wheel Ghost':'937:45149'};
const templates={};const fonts=new Map();
for(const [g,id] of Object.entries(templateIds)){const n=await figma.getNodeByIdAsync(id);templates[g]=n;for(const t of walk(n).filter(x=>x.type==='TEXT'))for(const s of t.getStyledTextSegments(['fontName']))fonts.set(JSON.stringify(s.fontName),s.fontName);}
await Promise.all([...fonts.values()].map(f=>figma.loadFontAsync(f)));
const section=await figma.getNodeByIdAsync('1043:44732');
const labels=['Strength','Wisdom','Vitality','Magic','Agility','Dread'];
const barStyleIds={"Common":"1031:41408","Rare":"1031:41410","Elite":"1031:41399","Unique":"1031:41413"};const barStyles={};for(const [g,id]of Object.entries(barStyleIds)){const n=await figma.getNodeByIdAsync(id);barStyles[g]={track:n.fills,strokes:n.strokes,base:n.children.find(c=>c.type==='FRAME').fills,bonus:n.children.find(c=>c.type==='RECTANGLE')?.fills??[]};}const gradeBonus=Object.fromEntries(Object.entries(barStyles).map(([g,s])=>[g,s.bonus]));
for(const c of inputs){
 const nm='Back / '+c.id.slice(1)+' / '+c.name+' / '+c.variant+' / '+c.grade;
 let card=section.children.find(n=>n.name===nm);
 if(card){cardsOut.push({id:card.id,source:c.node,serial:c.id,skipped:true});continue;}
 card=templates[c.grade].clone();section.appendChild(card);card.name=nm;card.x=c.x;card.y=c.y;card.placeholder=true;
 let all=walk(card),texts=all.filter(n=>n.type==='TEXT');
 function set(t,value){if(!t)throw new Error('Missing text '+value);t.characters=String(value);changed.push(t.id);}
 set(texts.find(t=>t.characters==='Count Vampire'),c.name);
 set(texts.find(t=>t.characters==='Cursed city'),c.variant);
 set(texts.find(t=>['Common','Rare','Elite','Unique'].includes(t.characters)),c.grade);
 set(texts.find(t=>t.fontSize===32),c.power);
 const serial=texts.find(t=>t.characters.startsWith('#'));serial.textAutoResize='WIDTH_AND_HEIGHT';set(serial,c.id);
 const badgeBox=serial.parent;badgeBox.primaryAxisSizingMode='AUTO';badgeBox.counterAxisSizingMode='AUTO';badgeBox.layoutSizingHorizontal='HUG';changed.push(badgeBox.id);
 const head=all.find(n=>n.name==='card-header');head.primaryAxisAlignItems='SPACE_BETWEEN';changed.push(head.id);
 const lore=texts.find(t=>t.characters.length>100);set(lore,c.lore);lore.textAutoResize='HEIGHT';lore.resize(306,lore.height);
 const image=all.find(n=>n.name==='bg image');image.clipsContent=false;const pf=image.fills.find(f=>f.type==='IMAGE');const paint=JSON.parse(JSON.stringify(pf));paint.imageHash=c.hash;paint.scaleMode='FILL';delete paint.imageTransform;image.fills=[paint];changed.push(image.id);
 const badge=all.find(n=>n.type==='INSTANCE'&&n.name==='badges of chracters ');
 const bx=badge.x,by=badge.y;badge.swapComponent(await figma.getNodeByIdAsync(badges[c.name]));badge.resize(105,105);badge.x=bx;badge.y=by;changed.push(badge.id);
 const bars=[];
 for(let j=0;j<labels.length;j++){
  const label=texts.find(t=>t.characters===labels[j]);const val=label.parent.children.find(n=>n.type==='TEXT'&&n.id!==label.id);set(val,c.stats[j]);
  const detail=label.parent.parent;const track=detail.children.find(n=>'children'in n&&n!==label.parent);const fill=track.children.find(n=>n.type==='FRAME');let bonus=track.children.find(n=>n.type==='RECTANGLE');
  track.name='Bar/'+labels[j]+'/Track';track.layoutMode='HORIZONTAL';track.primaryAxisSizingMode='FIXED';track.counterAxisSizingMode='FIXED';track.primaryAxisAlignItems='MIN';track.counterAxisAlignItems='CENTER';track.itemSpacing=0;track.paddingLeft=0;track.paddingRight=0;track.paddingTop=0;track.paddingBottom=0;track.resize(125,8);track.clipsContent=true;track.strokesIncludedInLayout=false;track.fills=JSON.parse(JSON.stringify(barStyles[c.grade].track));track.strokes=JSON.parse(JSON.stringify(barStyles[c.grade].strokes));
  fill.name='Bar/'+labels[j]+'/Common base';fill.fills=JSON.parse(JSON.stringify(barStyles[c.grade].base));fill.cornerRadius=0;fill.resize(125*c.base[j]/100,8);fill.layoutSizingHorizontal='FIXED';fill.layoutSizingVertical='FIXED';
  if(!bonus){bonus=figma.createRectangle();track.appendChild(bonus);created.push(bonus.id);}
  bonus.name='Bar/'+labels[j]+'/Grade bonus';bonus.cornerRadius=0;bonus.resize(Math.max(0.01,125*c.bonus[j]/100),8);bonus.layoutSizingHorizontal='FIXED';bonus.layoutSizingVertical='FIXED';bonus.visible=c.bonus[j]>0;bonus.fills=JSON.parse(JSON.stringify(gradeBonus[c.grade]??fill.fills));
  changed.push(track.id,fill.id,bonus.id);bars.push({stat:labels[j],base:c.base[j],value:c.stats[j],baseWidth:fill.width,bonusWidth:bonus.visible?bonus.width:0});
 }
 for(const orphan of walk(card).filter(n=>n.name.includes('Bright end segment')))orphan.remove();card.placeholder=false;
 created.push(...walk(card).map(n=>n.id));
 cardsOut.push({id:card.id,source:c.node,serial:c.id,power:c.power,sum:c.stats.reduce((a,b)=>a+b,0),loreHeight:lore.height,badgeMain:badge.mainComponent.id,barChecks:bars.length,barFailures:bars.filter(b=>Math.abs(b.baseWidth-b.base*1.25)>0.01||Math.abs(b.bonusWidth-(b.value-b.base)*1.25)>0.01)});
}
const grouped={};for(const id of new Set(created)){const k=id.slice(0,id.lastIndexOf(':')+1),n=Number(id.slice(id.lastIndexOf(':')+1));(grouped[k]??=[]).push(n);}const encoded={};for(const [k,nums]of Object.entries(grouped)){nums.sort((a,b)=>a-b);const spans=[];let s=nums[0],e=s;for(let i=1;i<=nums.length;i++){if(nums[i]===e+1){e=nums[i];continue;}spans.push(s===e?String(s):s+'-'+e);s=nums[i];e=s;}encoded[k]=spans.join(',');}return {createdNodeIds:cardsOut.filter(c=>!c.skipped).map(c=>c.id),createdSubtreeIds:{encoding:'Each key is an ID prefix; values are comma-separated integer suffixes or inclusive ranges. Expand to reconstruct every created node ID.',groups:encoded},mutatedNodeIds:[...new Set(changed)],cards:cardsOut};
