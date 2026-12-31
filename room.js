const canvas=document.querySelector('canvas'),g=canvas.getContext('2d'),room=new Image
room.src='room.webp'
let ac,enabled=true
function tone(hz,delay=0){
 if(!enabled||!window.AudioContext)return
 ac??=new AudioContext();ac.resume()
 let osc=ac.createOscillator(),vol=ac.createGain(),s=ac.currentTime+delay
 osc.type='square';osc.frequency.value=hz;osc.connect(vol).connect(ac.destination);vol.gain.setValueAtTime(.032,s);vol.gain.exponentialRampToValueAtTime(.0001,s+.19);osc.start(s);osc.stop(s+.2)
}
sound.onclick=()=>{enabled=!enabled;sound.textContent=enabled?'Sound on':'Muted';tone(880)}
const palette={k:'#100b24',h:'#37203f',b:'#784461',c:'#65faff',p:'#ff4785',t:'#ffbb84',s:'#bc614f',j:'#6c3ddd',v:'#402179',d:'#1a2044',l:'#405582',w:'#ffe7d2',y:'#ffbc27'}
const cap=[
'   kkkkkkk    ',
'  kpppppppkk  ',
' kppppppppppk ',
' kpppkhhhkkpk ',
' kkkkyyyyykkk ',
' khhbbbbbbhhk ',
' kshhhhhhhhsk ',
'  kshhhhhhsk  ',
'   kksssskk   ']
const face=[
'   kkkkkkk    ',
'  kpppppppkk  ',
' kppppwwppppk ',
' kppppwwppppk ',
' kkkkkkkkkkkk ',
' khsttttttshk ',
' kttktttktstk ',
'  ksttttttsk  ',
'   kksssskk   ']
const torso=['  kcccccccck  ',' kjjvvvvvvvjk ',' kjjjjjjjjjjk ','kjjjjjyyjjjjjk','kcjvjyyjjjvjck','kjjvjyyyyjvjjk','kvvkjjjyjjkvvk','kttkvjyjjv ktk',' kskvvvvvvksk ','   kkkkkkkk   ']
function avatar(x,y,walk,clock){
 let stride=walk?Math.sin(clock*14):0
 g.save();g.translate(Math.round(x),Math.round(y));g.fillStyle='#080319af';g.beginPath();g.ellipse(0,-4,51,13,0,0,7);g.fill()
 g.scale(facing<0?-1:1,1)
 function pixels(arr,dx,dy){arr.forEach((row,i)=>[...row].forEach((id,j)=>{if(palette[id]){g.fillStyle=palette[id];g.fillRect(dx+j*7,dy+i*7,7,7)}}))}
 for(let sign of [-1,1])pixels(['klllk','klddk','klddk','kdddk','kpppk','kwwwk','kkkkk'],sign*16-17+Math.round(stride*sign*11),-49-Math.round(Math.max(0,stride*sign)*17))
 let bob=Math.round(Math.abs(stride)*7+Math.sin(clock*3)*1.5)
 pixels(torso,-49,-111-bob);pixels(back?cap:face,-49+facing*5,-168-bob)
 g.restore()
 g.textAlign='center';g.font='900 21px monospace';g.fillStyle='#100523';g.fillRect(x-21,y-213,42,27);g.fillStyle='#61ffff';g.fillText('1P',x,y-192)
}
const names=['','','','Ballistics'],colors=['#ffba42','#4befff','#ff62ee','#a6ff45'],centers=[370,643,916,1186]
let x=1186,y=877,facing=0,back=true,target=null,keys={},near=-1,last=0
function launch(){
 if(near!==3||machine.open)return
 keys={};target=null;[440,659,880].forEach((n,i)=>tone(n,i*.065))
 title.textContent='Gate Zero: '+names[near]
 machine.showModal();screenGame.src='GateZero_Ballistics.html'
 try{let data=JSON.parse(localStorage.arcRecent||'{}');data[screenGame.getAttribute('src')]=Date.now();localStorage.arcRecent=JSON.stringify(data)}catch{}
}
screenGame.onload=()=>{if(machine.open)screenGame.focus()}
exitGame.onclick=()=>machine.close()
machine.oncancel=e=>e.preventDefault()
machine.onclose=()=>{screenGame.src='about:blank';exitGame.blur();play.blur();tone(294)}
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
 let i=centers.findIndex(c=>Math.abs(c-u)<135)
 if(v<590&&i>=0&&i<3)return; if(v<590&&i===3){if(i===near)launch();else target=[centers[i],661]}
 else target=[clamp(u,60,1440),clamp(v,620,972)]
}
const clamp=(n,l,h)=>Math.min(h,Math.max(l,n))
function draw(ms){
 let dt=Math.min(.12,(ms-last)*.001),t=ms*.001;last=ms;requestAnimationFrame(draw)
 if(machine.open||!room.naturalWidth)return
 let u=!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft),v=!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)
 if(target){u=target[0]-x;v=target[1]-y}
 let dist=Math.hypot(u,v),walk=dist>0
 if(walk){
 let pace=target?Math.min(dt*410,dist):dt*410
 x=clamp(x+u/dist*pace,60,1440);y=clamp(y+v/dist*pace,620,972)
 facing=Math.sign(u);back=v<0
 if(target&&dist<=pace){target=null;back=true;facing=0}
 }
 let i=centers.findIndex(c=>Math.abs(c-x)<122&&y<729)
 if(i!==3)i=-1; if(i!==near){
 near=i;play.hidden=i<0
 if(i>=0){tone(523);play.textContent='[E] PLAY '+names[i].toUpperCase();play.style.left=centers[i]/15+'%';play.style.top='40%';play.style.setProperty('--h',colors[i])}}
 g.clearRect(0,0,1500,1000)
 for(let j=0;j<4;j++){
 let c=centers[j];
 if(j<3){
 g.fillStyle='#090622bc';g.fillRect(c-147,186,262,396)
 g.fillStyle='#120d29';g.fillRect(c-140,196,218,56);g.fillRect(c-71,269,140,139)
 g.fillStyle='#a29bbf';g.textAlign='center';g.font='bold 24px monospace';g.fillText('CABINET 0'+(j+1),c-31,233);g.font='bold 20px monospace';g.fillText('OFFLINE',c,345);continue}
 g.fillStyle=colors[j];g.globalAlpha=.12;g.fillRect(c-66,275+((t*62+j*28)%125),132,5)
 g.globalAlpha=.4+.35*Math.sin(t*5+j);g.fillRect(c-10,484,6,14);g.globalAlpha=1
 if(j===near){g.save();g.strokeStyle=colors[j];g.shadowColor=colors[j];g.shadowBlur=14;g.lineWidth=4;g.beginPath();g.ellipse(c,652,99,27,0,0,7);g.stroke();g.restore()}
 }
 if(target){g.strokeStyle='#69ffff';g.lineWidth=3;g.beginPath();g.ellipse(...target,18,7,0,0,7);g.stroke()}
 avatar(x,y,walk,t)
}
requestAnimationFrame(draw)
