const canvas=document.querySelector('canvas'),g=canvas.getContext('2d'),room=new Image
room.src='room.webp';const dragon=new Image();dragon.src='scales.jpg?v=97'
let ac,enabled=true
function tone(hz,delay=0){
 if(!enabled||!window.AudioContext)return
 ac??=new AudioContext();ac.resume()
 let osc=ac.createOscillator(),vol=ac.createGain(),s=ac.currentTime+delay
 osc.type='square';osc.frequency.value=hz;osc.connect(vol).connect(ac.destination);vol.gain.setValueAtTime(.032,s);vol.gain.exponentialRampToValueAtTime(.0001,s+.19);osc.start(s);osc.stop(s+.2)
}
// One continuous floor mix. Fade behind cabinets without restarting the track.
const jukebox=document.createElement('button')
jukebox.title='Arcade music • Neon After Hours'
sound.before(jukebox)
const compact=document.createElement('style');compact.textContent='@media(max-width:520px){#hint{display:none}footer button,footer a{white-space:nowrap;padding:7px 5px}}';document.head.append(compact)
let musicOn=true,channel,loading=false,track
try{musicOn=localStorage.arcadeMusic!=='off'}catch{}
function mix(){
 jukebox.textContent=musicOn?'Music on':'Music off'
 jukebox.setAttribute('aria-pressed',String(musicOn))
 jukebox.style.color=musicOn&&enabled?'#65ffde':'#d2c1f0'
 if(!channel)return
 let active=enabled&&musicOn&&!machine.open&&!document.hidden
 channel.gain.setTargetAtTime(active?.38:0,ac.currentTime,active?.28:.065)
}
async function wake(){
 if(!window.AudioContext||!enabled||!musicOn||machine.open||document.hidden)return
 ac??=new AudioContext()
 if(ac.state!=='running')ac.resume().catch(()=>{})
 if(loading||track)return
 loading=true
 try{
  const response=await fetch('afterhours.mp3')
  if(!response.ok)throw Error('Soundtrack unavailable')
  const buffer=await ac.decodeAudioData(await response.arrayBuffer())
  channel=ac.createGain();channel.gain.value=0;channel.connect(ac.destination)
  track=ac.createBufferSource();track.buffer=buffer;track.loop=true
  track.connect(channel);track.start();mix()
 }catch{track=null;jukebox.textContent='Retry music'}
 finally{loading=false}
}
jukebox.onclick=()=>{
 if(jukebox.textContent!=='Retry music')musicOn=!musicOn
 try{localStorage.arcadeMusic=musicOn?'on':'off'}catch{}
 jukebox.blur();mix();wake()
}
for(let event of ['pointerdown','keydown','touchend'])window.addEventListener(event,wake,{passive:true})
document.addEventListener('visibilitychange',()=>{mix();wake()})
window.addEventListener('pageshow',()=>{mix();wake()})
mix()
sound.onclick=()=>{enabled=!enabled;sound.textContent=enabled?'Sound on':'Muted';mix();wake();tone(880)}
const hero=new Image(),frames=[]
hero.onload=()=>{
 const w=Math.floor(hero.width/3),h=Math.floor(hero.height/3)
 for(let i=0;i<9;i++){
 let c=document.createElement('canvas');c.width=w;c.height=h
 let ctx=c.getContext('2d');ctx.drawImage(hero,-(i%3)*w,-Math.floor(i/3)*h)
 let im=ctx.getImageData(0,0,w,h),d=im.data,cols=new Uint16Array(w),rows=new Uint16Array(h)
 for(let j=0;j<d.length;j+=4){
 let excess=d[j+1]-Math.max(d[j],d[j+2])
 if(excess>35&&d[j+2]<d[j+1]*.69){d[j+3]=0;continue}
 if(excess>0&&d[j+2]<d[j+1]*.69)d[j+1]-=excess
 cols[(j/4)%w]++;rows[Math.floor(j/4/w)]++
 }
 ctx.putImageData(im,0,0)
 let left=cols.findIndex(v=>v>6),right=cols.findLastIndex(v=>v>6),top=rows.findIndex(v=>v>7),bottom=rows.findLastIndex(v=>v>7)
 frames.push([c,left,top,right-left+1,bottom-top+1])
 }
}
hero.src='runner.webp?v=2'
let stride=0,pose=0,flip=1
function avatar(x,y,walk,t){
 if(!frames.length)return
 const [img,l,b,w,h]=frames[pose+(walk?[0,1,0,2][Math.floor(stride/34)%4]:0)]
 let height=scale(y)*200+(walk?Math.sin(stride*Math.PI/34)*3:Math.sin(t*3)*1.6),width=height*w/h
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(walk&&pose!==3&&Math.floor(stride/34)%4===3?-1:flip,1)
 g.fillStyle='#040014ad';g.beginPath();g.ellipse(0,-2,width*.51,10,0,0,Math.PI*2);g.fill()
 g.save();g.globalAlpha=.14;g.scale(1,-.49);g.drawImage(img,l,b,w,h,-width/2,-height,width,height);g.restore()
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
 g.drawImage(img,l,b,w,h,-width/2,-height,width,height)
 g.restore()
}
const originals=['Dragonheart','Galaxy','Midnight','Ballistics','Kickshift'],colors=['#ffba42','#4befff','#ff62ee','#a6ff45','#ff9350'],centers=[547,686,819,956,547]
const bonus=['Prism Break','Ice Riot','Hot Streak','Kingpin','Dust County','Beat Circuit','Abyss Run']
const covers=bonus.map((_,i)=>{let a=new Image;a.src='cab'+i+'.jpg';return a})
const names=[...originals,...bonus,'Lucky Dip']
const sideSpots=[688,763,847,938].map(y=>[454-(y-650)*.69,y])
sideSpots.push(...sideSpots.map(([x,y])=>[1500-x,y]))
colors.push('#ffa739','#47faff','#ffdd68','#fa6aff','#ff6a57','#61cfff','#74ffe1','#ff87b4')
function sideArt(t){
 for(let i=0;i<8;i++){
 const [a,b]=sideSpots[i],j=i%4,right=i>=4
 let [u,v,w,h]=[[329,523,45,84],[269,564,56,99],[203,604,67,110],[117,656,81,137]][j]
 if(right)u=1500-u
 let tint=colors[5+i]
 g.save();g.translate(u,v);g.transform(1,right?.48:-.48,right?-.4:.4,1,0,0)
 if(i===7){
 g.scale(.87,.85)
 g.fillStyle='#180932';g.fillRect(-w/2,-h/2,w,h)
 g.strokeStyle='#ff549d';g.lineWidth=4;g.strokeRect(-w/2+3,-h/2+3,w-6,h-6)
 const glyph=['0111110','1100011','1100011','0000111','0001110','0011000','0011000','0000000','0011000','0011000']
 for(let d of [5,0])glyph.forEach((row,y)=>[...row].forEach((v,x)=>{
 if(v==='1'){g.fillStyle=d?'#e53081':y<3?'#fffad2':'#ffcf44';g.fillRect(x*9-31,y*10-52+d,9,10)}
 }))
 }else{
 const art=covers[i]
 if(art.naturalWidth)g.drawImage(art,art.width*.24,0,art.width*.52,art.height,-w/2,-h/2,w,h)
 g.fillStyle='#ffffff3a';g.fillRect(-w/2,(t*35%h)-h/2,w,3)
 }
 g.restore()
 g.save();g.translate(a,b);g.textAlign='center';g.font='bold 17px monospace'
 g.strokeStyle=tint;g.lineWidth=2;g.shadowColor=tint;g.shadowBlur=near===i+5?16:4
 g.fillStyle='#100728e6';g.fillRect(-69,-16,138,30);g.strokeRect(-69,-16,138,30)
 g.fillStyle=tint;g.fillText(names[i+5].toUpperCase(),0,5,129);g.restore()
 }}
let x=750,y=872,facing=0,back=true,target=null,keys={},near=-1,last=0
function launch(){
 if(near<0||machine.open)return
 keys={};target=null;[440,659,880].forEach((n,i)=>tone(n,i*.065))
 let slot=near===12?Math.floor(Math.random()*12):near
 title.textContent=['Dragonheart • For Mrs. Shazam','Galaxy Outlaws','Midnight Overdrive','Gate Zero: Ballistics','Kickshift'][slot]||names[slot]
 machine.showModal();mix();screenGame.src=['Dragon.html','Galaxy.html','Midnight.html','GateZero_Ballistics.html','Kickshift.html'][slot]||'Classics.html?'+(slot-5)
 try{let data=JSON.parse(localStorage.arcRecent||'{}');data[screenGame.getAttribute('src')]=Date.now();localStorage.arcRecent=JSON.stringify(data)}catch{}
}
screenGame.onload=()=>{if(machine.open)screenGame.focus()}
exitGame.onclick=()=>machine.close()
machine.oncancel=e=>e.preventDefault()
machine.onclose=()=>{mix();wake();screenGame.src='about:blank';exitGame.blur();play.blur();tone(294)}
full.onclick=()=>screenGame.requestFullscreen()
play.onclick=launch
window.onkeydown=e=>{
 if(machine.open)return
 if(e.code==="KeyE"&&!e.repeat){launch();return}if(['Enter','Space'].includes(e.code)&&!e.repeat&&e.target==document.body){e.preventDefault();launch();return}
 if(/^Arrow|^Key[WASD]$/.test(e.code)){e.preventDefault();keys[e.code]=1;target=null}
}
window.onkeyup=e=>delete keys[e.code]
window.onblur=()=>keys={}
canvas.onpointerdown=e=>{
 let b=canvas.getBoundingClientRect(),u=1500*(e.clientX-b.left)/b.width,v=1000*(e.clientY-b.top)/b.height
 let side=sideSpots.findIndex(([a,b])=>Math.abs(u-a)<75&&Math.abs(v-b)<33)
 let z=Math.min(u,1500-u)
 if(side<0&&z<405&&v>=405&&v<855){
 let n=z<157?3:z<228?2:z<296?1:0
 if(v>=394+32*n&&v<=668+n*69)side=n+(u>750?4:0)
 }
 if(side>=0){if(near===5+side)launch();else target=sideSpots[side];return}
 if(u>=1125&&u<1325&&v>=210&&v<=479){if(near===0)launch();else target=[1100,523];return}
 let i=centers.findIndex((c,n)=>n>0&&Math.abs(c-u)<66)
 if(v<505&&i>=0&&names[i]){if(i===near)launch();else target=[centers[i],551]}
 else {let yy=clamp(v,522,969);target=[clamp(u,edge(yy),1500-edge(yy)),yy]}
}
const clamp=(n,l,h)=>Math.min(h,Math.max(l,n))
const scale=y=>.69+(y-522)*.00112
const edge=y=>y<585?380+(y-522)*.96:y<650?440:440-(y-650)*.69
function draw(ms){
 let dt=Math.min(.1,(ms-last)*.001),t=ms*.001;last=ms;requestAnimationFrame(draw)
 if(machine.open||!room.naturalWidth)return
 let u=!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft),v=!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)
 if(target){u=target[0]-x;v=target[1]-y;if(y>650&&target[1]<650&&Math.abs(x-750)>310){u=clamp(target[0],441,1059)-x;v=650-y}}
 let d=Math.hypot(u,v),ox=x,oy=y
 if(d){
 let pace=dt*440*scale(y);if(target)pace=Math.min(pace,d)
 y=clamp(y+v/d*pace,522,969);x=clamp(x+u/d*pace,edge(y),1500-edge(y))
 pose=Math.abs(u)>Math.abs(v)?3:v>0?0:6;flip=pose===3&&u<0?-1:1
 if(target&&Math.hypot(x-target[0],y-target[1])<1){target=null;if(y<615)pose=6}
 }
 let step=Math.hypot(x-ox,y-oy);stride+=step/scale(y)
 let i=x>=1030&&y<586?0:centers.findIndex((c,n)=>n>0&&Math.abs(c-x)<67&&y<622)
 let side=sideSpots.findIndex(([a,b])=>Math.abs(x-a)<78&&Math.abs(y-b)<37)
 if(side>=0)i=5+side
 if(i!==near){
 near=i;play.hidden=i<0
 if(i>=0){tone(523);play.textContent='[E] PLAY '+names[i].toUpperCase();play.style.left=side>=0?(side<4?26:74)+'%':i===0?'80%':centers[i]/15+'%';play.style.top=side>=0?(sideSpots[side][1]-172)/10+'%':i===0?'23%':'26%';play.style.setProperty('--h',colors[i])}}
 g.clearRect(0,0,1500,1000)
 g.save()
 if(dragon.naturalWidth){
 g.drawImage(dragon,0,dragon.height*.27,dragon.width,dragon.height*.57,1208,249,88,67)
 g.save();g.transform(1,.055,-1.02,1,1223,328);g.drawImage(dragon,0,0,77,46);g.restore()
 }
 g.shadowColor='#ffb138';g.shadowBlur=10;g.fillStyle='#100522';g.fillRect(1183,212,137,28)
 g.textAlign='center';g.font='bold 18px monospace';g.fillStyle='#ffce62';g.fillText('DRAGONHEART',1251,232)
 g.strokeStyle='#ffe074';g.lineWidth=4;g.beginPath();g.ellipse(1100,517,38+4*Math.sin(t*4),12,0,0,7);g.stroke()
 g.restore()
 for(let j=1;j<5;j++){
 let c=centers[j],art=covers[bonus.indexOf(names[j])]
 if(art?.naturalWidth)g.drawImage(art,c-42,307,84,63)
 if(names[j]){g.fillStyle="#110924";g.fillRect(c-47,277,94,23);g.fillStyle=colors[j];g.font="bold 15px monospace";g.textAlign="center";g.fillText(names[j].toUpperCase(),c,294,91)}
 if(!names[j]){g.fillStyle='#0c062698';g.fillRect(c-56,270,110,222);continue}
 g.fillStyle=colors[j];g.globalAlpha=.2;g.fillRect(c-43,304+((t*48+j*28)%72),86,4);g.globalAlpha=1
 g.save();g.strokeStyle=colors[j];g.shadowColor=colors[j];g.shadowBlur=10;g.lineWidth=4
 if(j===near){g.beginPath();g.ellipse(c,545,58,16,0,0,7);g.stroke()}
 else{g.translate(c,512+4*Math.sin(t*4));g.beginPath();g.moveTo(-10,0);g.lineTo(0,-7);g.lineTo(10,0);g.stroke()}
 g.restore()
 }
 if(target){g.strokeStyle='#69ffff';g.lineWidth=3;g.beginPath();g.ellipse(...target,18,7,0,0,7);g.stroke()}
 sideArt(t)
 avatar(x,y,step>.1,t)
}
requestAnimationFrame(draw)
