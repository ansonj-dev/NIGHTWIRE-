const $=s=>document.getElementById(s),can=$('patch'),c=can.getContext('2d'),sky=$('sky'),sc=sky.getContext('2d'),T=Math.PI*2,rand=Math.random,pick=n=>Math.floor(rand()*n),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),pad=n=>String(n).padStart(2,'0')
let u=47;function rng(){return (u=u*16807%2147483647)/2147483647}
const colors=['#ff643a','#53d5c9','#ffc343','#9e9bff','#ff84ac'],names=['FERRY','DINER','RADIO','DEPOT','ROOFS'],ids=[12,27,38,46,59],seq=[0,1,2,3,4],shuffle=()=>{let a=[...seq];for(let i=4;i;i--){let j=pick(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const tape=[
['Mira • Last ferry','Dad? The ferry stopped in the dark.','I can see your boat. I’m bringing the lamp.'],
['Rafi • Bakery','The oven’s still warm. Who needs bread?','The night crew just arrived. Save us six.'],
['June • Radio booth','I forgot how our song ends.','Leave the line open. I’ll sing your part.'],
['Jo • North station','A boy here says his dog is on the last train.','Tell him I’ve got a very sleepy passenger.'],
['Ada • Tower seven','I’m eight today. Nobody can find our door.','Look out the window. We brought candles.'],
['Tom • Projection room','The whole street came for the film.','Point the projector at my wall. I’ve got power.'],
['Nell • Rooftop','Mum, the city looks like the sea tonight.','Count the windows with me. One, two…'],
['Ash • Bus twelve','The wedding band is stuck on my bus.','Open the doors. We’ll dance in the street.'],
['Lin • Old harbour','Grandpa’s lighthouse hasn’t turned in years.','Hear that? He found the crank.'],
['Bea • Apartment 5','Is anyone else awake?','The whole block. Come join us upstairs.'],
['Leo • Print shop','I have a letter here from thirty years ago.','I know that handwriting. Please read it.'],
['Mira • Shoreline','I made it home. Can I call the operator?','You stayed on the line. I won’t forget.']]
let mode='menu',g,local=false,room,client,me=0,seats=[],invite='',joining=false,key=new URLSearchParams(location.search).get('room'),lastNet=0,session='',token,ended='',lastEvent=0,archive=[],best=[],mute=false,audio,music=new Audio('night.mp3'),tips,t=0,prev=0,wide=true,H=320,drag={},hover=-1,anim=[],pop=[],lag=0
try{archive=JSON.parse(localStorage.nwLog||'[]');best=JSON.parse(localStorage.nwTop||'[]')}catch{}
music.volume=.42;music.loop=true
function unlock(){if(!audio&&window.AudioContext)audio=new AudioContext();audio?.resume();if(!mute&&music.paused)music.play().catch(()=>{})}
function tone(h,z=.18,v=.08,d=0,end=h,w='sine'){
if(!audio||mute)return
let a=audio.createGain(),o=audio.createOscillator(),s=audio.currentTime+d;o.type=w;o.frequency.setValueAtTime(h,s);o.frequency.exponentialRampToValueAtTime(end,s+z);a.gain.setValueAtTime(.0001,s);a.gain.linearRampToValueAtTime(v,s+.008);a.gain.exponentialRampToValueAtTime(.0001,s+z);o.connect(a);a.connect(audio.destination);o.start(s);o.stop(s+z+.02)}
function ring(){for(let j=0;j<3;j++){tone(780,.12,.035,j*.085);tone(1060,.1,.026,j*.085)}}
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(tips);tips=setTimeout(()=>$('toast').hidden=true,2100)}
function resize(){wide=can.clientWidth/can.clientHeight>2;H=wide?320:680;can.width=1800;can.height=H*1.8;sky.width=wide?840:430;sky.height=wide?168:196}
onresize=resize;resize()
let oldSky=''
function city(){
let w=sky.width,h=sky.height,v=g.count,light=Math.min(1,v/24),a=mode==='menu'?.43:light
let k=[w,v,mode,Math.floor(t*10)].join();if(k===oldSky)return;oldSky=k;u=51
let grad=sc.createLinearGradient(0,0,0,h);['#241846','#704073','#e66366','#ffac5d'].forEach((f,i)=>grad.addColorStop(i/3,f));sc.fillStyle=grad;sc.fillRect(0,0,w,h)
function rect(x,y,l,b,f){sc.fillStyle=f;sc.fillRect(Math.floor(x),Math.floor(y),Math.ceil(l),Math.ceil(b))}
let mx=w*.74,my=h*(.51-a*.19),r=h*.263
for(let j=-r;j<r;j++){let q=Math.sqrt(r*r-j*j);if(j<6||Math.floor(j)%5!==0)rect(mx-q,my+j,2*q,1,j>8?'#ffce73':'#ffedaa')}
for(let i=0;i<98;i++)rect(rng()*w,rng()*80,1,1,'#ffdfb3')
for(let i=0;i<36;i++){let x=(rng()*w+t*2)%w,y=rng()*70+24;rect(x,y,rng()*110,1+rng()*3,'#ff9e923d')}
for(let l=0;l<4;l++){
let x=-2
while(x<w){
let b=12+rng()*34,y=h*(.41+l*.104+rng()*.29),f=['#985071','#593761','#35294b','#161831'][l]
rect(x,y,b,h,f);rect(x+3,y-4,b*.46,5,f);if(rng()<.4)rect(x+4,y-15,1,15,f)
for(let i=4;i<b-3;i+=6)for(let j=y+5;j<h;j+=8){let q=rng();if(q<.65)rect(x+i,j,3,4,q<a*.61?(q<.23?'#ffc673':'#ff8061'):'#1d183b55')}
x+=b+1}}
for(let x of [w*.54,w*.93]){
rect(x,27,4,h,'#121427');for(let j of [30,39]){rect(x-14,j,32,3,'#121427');for(let y of [-11,0,11])rect(x+y,j-4,2,4,'#121427')}
for(let j=0;j<3;j++){sc.beginPath();sc.moveTo(x-400,24+j*8);sc.quadraticCurveTo(x-210,114+j*8,x,26+j*8);sc.quadraticCurveTo(x+140,88+j*9,x+245,32);sc.strokeStyle='#17152d';sc.lineWidth=1.3;sc.stroke()}}
for(let i=0;i<6;i++){let x=w*.68+i*9+Math.sin(t*.4)*20,y=30+Math.sin(i)*6;rect(x,y,4,1,'#251632');rect(x-1,y-1,1,1,'#251632');rect(x+4,y-1,1,1,'#251632')}
if(mode!=='menu')rect(0,0,w,h,'rgba(7,10,50,'+(.51*(1-light))+')')
for(let y=0;y<h;y+=3)rect(0,y,w,1,'#10092321')
}
function box(x,y,w,h,r,f,b=0,s='#121215'){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(b){c.lineWidth=b;c.strokeStyle=s;c.stroke()}}
function dot(x,y,r,f){c.beginPath();c.arc(x,y,r,0,T);c.fillStyle=f;c.fill()}
function txt(a,x,y,z,f='#efe4c9',font='m',align='center'){c.font=z+'px '+font;c.fillStyle=f;c.textAlign=align;c.textBaseline='middle';c.fillText(a,x,y)}
function jack(x,y,r,f,active){
if(active){c.shadowColor=f;c.shadowBlur=24}
for(let [k,col] of [[1.1,'#121216'],[1,'#a69c84'],[.88,'#49433e'],[.78,f],[.59,'#101015'],[.39,'#060608']])dot(x,y,r*k,col)
c.shadowBlur=0;dot(x-r*.2,y-r*.25,r*.11,'#ffffff5c')}
function cable(x,y,v,w,f){
let sag=wide?43:72
for(let [l,col,off] of [[15,'#08090ac0',6],[13,'#111119',0],[9,f,0],[2,'#ffffff7c',-2]]){
c.beginPath();c.moveTo(x,y+off);c.bezierCurveTo(x+95,y+sag+off,v-95,w+sag+off,v,w+off);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
for(let [a,b] of [[x,y],[v,w]]){dot(a,b,14,'#15151a');dot(a,b,11,f);dot(a-2,b-3,5,'#ffffff6b')}}
function row(i){return H*(.18+i*.177)}
function draw(){
c.setTransform(1.8,0,0,1.8,0,0);c.clearRect(0,0,1000,H);let z=wide?1:1.59,L=wide?265:301,R=wide?739:706
for(let x of [13,987])for(let y of [13,H-13]){dot(x,y,7,'#151519');dot(x,y,5,'#928b7c');box(x-4,y-1,8,2,1,'#403b39')}
txt('INCOMING',137,H*.057,17*z,'#beb8a9');txt('EXTENSIONS',857,H*.057,17*z,'#beb8a9')
for(let i of seq){
let y=row(i),p=g.rows[i],q=g.order[i],f=colors[i],selected=g.p.includes(i),a=p.life/p.max,b=p.wait>0
box(34,y-22*z,L-28,44*z,6,b?'#65605a':'#dfd5b9',3)
box(40,y-18*z,8,36*z,2,f)
if(wide){txt((i+1)+' '+names[i],60,y,18,'#413c35','m','left')}
else txt(''+(i+1),76,y,33,'#433b30')
txt(b?'✓':p.math?ids[p.dest]-p.math+'+'+p.math:pad(ids[p.dest]),wide?190:169,y-2,(p.math?23:35)*z,'#29262a','b')
if(!b)box(53,y+14*z,(L-99)*clamp(a,0,1),4*z,2,a<.27?'#ff3a1c':'#398678')
jack(L,y,21*z,f,selected);if(selected)txt('P'+(g.p.indexOf(i)+1),L+51*z,y-11*z,15*z,f)
box(R-10,y-22*z,976-R,44*z,7,'#191a1b',2,'#585551')
jack(R,y,21*z,'#f3c877',hover===i)
txt(pad(ids[q]),wide?835:832,y,36*z,'#ffca68','b')
txt('ASDFG'[i],934,y,18*z,'#a79f90')
}
if(!g.p.some(v=>v>=0)&&!anim.length){
for(let i=0;i<41;i++)box(352+i*7.4,H*.47-(6+Math.abs(Math.sin(i*.37+t*4)*Math.cos(i*.09+t))*32)*z/2,4,(6+Math.abs(Math.sin(i*.37+t*4)*Math.cos(i*.09+t))*32)*z,2,i%5?'#77c0a7':'#e5a65a')
txt(mode==='menu'?'PATCH A LINE':g.left<20?'SURGE':g.left<40?'CROSS TALK':'ON AIR',500,H*.64,17*z,'#d8c5a4')
}
g.p.forEach((i,k)=>{if(i<0)return;let d=drag[k];cable(L,row(i),d?.x??(475+35*k),d?.y??row(i),colors[i])})
for(let e of anim){let b=1-(t-e.t)/.62;if(b<=0)continue;c.globalAlpha=b;cable(L,row(e.i),R,row(e.j),e.ok?colors[e.i]:'#ff2920');txt(e.ok?'+'+e.pts:'MISS',500,H*.5-80*(1-b),32*z,e.ok?'#fff6cd':'#ff8053','b');c.globalAlpha=1}
anim=anim.filter(e=>t-e.t<.62)}
let serial=0,story=0,localId=Math.random().toString(36).slice(2),seen='',posted='',locked=false
function ticket(dest,delay=0){
let max=g.left>40?17:g.left>20?14:11
return {dest,id:++serial,story:story++%12,life:max,max,wait:delay,math:g.left<40&&rand()<.47?1+pick(6):0}}
function reset(preview=false){
let a=preview?seq:shuffle()
story=preview?0:archive.length<12?0:pick(12)
g={uid:Math.random(),order:preview?[3,0,4,2,1]:shuffle(),count:0,left:60,score:0,streak:0,miss:0,p:[-1,-1,-1,-1],stats:[0,0,0,0],ev:0,rows:[],quote:'Connect 18 calls before dawn. Match the numbers.',who:'00:00   /   NIGHT SHIFT',win:-1,last:0,log:[],relays:0}
g.rows=a.map((d,i)=>{let p=ticket(d);p.life+=i*1.4;p.max=p.life;return p})
}
function ui(){
let menu=mode==='menu'
$('intro').hidden=!menu;$('message').hidden=menu
$('multi').textContent=joining?'CANCEL CALL':key?'REJOIN':window.connectLan?'HOST LAN':'CO-OP'
$('action').textContent=menu?'2P LOCAL':room?'INVITE • '+room.humans.length+'/4':'END SHIFT'
$('tip').textContent=menu?'Connect matching numbers • Drag or tap both ends':local?'P1 selects 1–5  /  P2 plugs A S D F G':room?'Patch a teammate’s open line for +100':'Drag or tap • 1–5 then A S D F G • Match the numbers'
}
function hud(){
for(let [el,v] of Object.entries({time:pad(Math.ceil(g.left)),calls:pad(g.count),chain:'×'+(1+Math.min(4,Math.floor(g.streak/3))),pts:String(g.score).padStart(4,'0'),voice:g.quote,caption:g.who}))if($(el).textContent!==v)$(el).textContent=v
$('time').style.color=g.left<10?'#ff6840':'#ffb450'
}
function begin(){
if(!mute){music.currentTime=0;music.play().catch(()=>{})}
session=g.uid;mode='live';if(room?.isHost){g.ready=false;g.who='SWITCHBOARD   /   CO-OP';g.quote='Invite a friend. The first patch starts the clock.'}lastEvent=g.ev;ended='';anim=[];drag={};token=null;ui();$('modal').close();ring()
if(room?.isHost&&client.leaderboards&&cfg.projectId!=='proj_star_arena'){let id=g.uid;client.leaderboards.startRun('global').then(r=>{if(g.uid===id)token=r.token}).catch(()=>toast('Score will stay local'))}}
function start(first=false){if(joining)return;if(!first)reset();begin()}
function home(){room?.leave();room=null;me=0;key=null;seats=[];local=false;mode='menu';anim=[];drag={};$('modal').close();reset(true);ui();try{history.replaceState(null,'',location.pathname)}catch{}}
function say(i){let p=g.rows[i],l=tape[p.story];g.who=l[0].toUpperCase()+'   /   LINE '+(i+1);g.quote='“'+l[1]+'”'}
function dropped(i){g.p=g.p.map(v=>v===i?-1:v)}
function handle(k,[type,i,id]){
if(g.win>=0||k<0||k>3||!Number.isInteger(i)||i<0||i>4)return
if(type===0){
let p=g.rows[i];if(p.wait>0||p.id!==id||g.p.includes(i))return
g.ready=true;g.p[k]=i;say(i);return}
if(type===2){g.p[k]=-1;return}
if(type!==1)return
let who=g.p[k]>=0?k:g.p.findIndex(j=>j>=0&&g.rows[j].dest===g.order[i])
if(who<0)return
let j=g.p[who],p=g.rows[j]
if(id&&id!==p.id)return
let ok=p.dest===g.order[i],relay=k!==who,pts=0;dropped(j)
if(ok){
g.count++;g.streak++;pts=100*(1+Math.min(4,Math.floor(g.streak/3)))+(relay?100:0)+Math.ceil(p.life)*2;g.score+=pts;g.stats[k]++;if(relay){g.stats[who]++;g.relays++}
g.log.push(p.story);g.log=[...new Set(g.log)]
g.quote='“'+tape[p.story][2]+'”';g.who=(relay?'RELAY +100  /  ':'')+tape[p.story][0].toUpperCase()+'   ✓   CONNECTED'
let choices=seq.filter(x=>x!==p.dest);g.rows[j]=ticket(choices[pick(4)],.72)
}else{g.streak=0;g.miss++;g.left=Math.max(0,g.left-1);g.quote='Wrong line. Try the matching number.';g.who='CROSSED WIRES   /   −1 SECOND'}
g.ev++;g.effect={i:j,j:i,pts,ok}
}
function tick(dt){
if(g.win>=0||g.ready===false)return
let was=g.left;g.left=Math.max(0,was-dt)
for(let edge of [40,20])if(was>edge&&g.left<=edge){g.order=shuffle();g.who='NETWORK RESET   /   PORTS SHUFFLED';g.quote=edge===40?'Cross talk! Add the digits on noisy lines.':'Final surge. The lines are getting faster.';g.p.fill(-1)}
for(let [i,p] of g.rows.entries()){
if(p.wait>0){p.wait-=dt;continue}
p.life-=dt
if(p.life<=0){dropped(i);g.rows[i]=ticket(pick(5),.55);g.miss++;g.streak=0;g.who='LOST SIGNAL   /   LINE '+(i+1);g.quote='A caller hung up. Keep going.'}}
if(!g.left)g.win=+(g.count>=18)}
function fx(){
if(g.ev!==lastEvent){lastEvent=g.ev;let e=g.effect;anim.push({...e,t})
if(e.ok){tone(440,.26);tone(660,.32,.09,.075);tone(880,.35,.06,.14)}else tone(165,.34,.12,0,65,'triangle')}
let s=Math.ceil(g.left)
if(g.left<=10&&s!==lag){tone(960,.08,.06);lag=s}
if(g.win>=0&&ended!==g.uid)finish()}
function modal(title,body,buttons){
let d=$('modal');d.replaceChildren();let h=document.createElement('h2');h.textContent=title;d.append(h)
for(let a of body){let p=document.createElement('p');p.textContent=a;d.append(p)}
for(let [name,fn] of buttons){let b=document.createElement('button');b.textContent=name;b.onclick=()=>{d.close();fn?.()};d.append(b)}
if(!d.open)d.showModal();d.scrollTop=0}
function finish(){
ended=g.uid;archive=[...new Set([...archive,...g.log])];best=[...best,g.score].sort((a,b)=>b-a).slice(0,5)
try{localStorage.nwTop=JSON.stringify(best);localStorage.nwLog=JSON.stringify(archive)}catch{}
if(room?.isHost&&token)client.leaderboards.submit('global',g.score,{runToken:token,metadata:{calls:g.count}}).then(r=>toast(r.accepted?'Team score posted':'Score saved locally')).catch(()=>toast('Score saved locally'))
;(g.win?[392,494,587,784]:[440,330,294]).forEach((a,i)=>tone(a,.9,.12,i*.16))
results()}
function results(){
modal(g.win?'THE CITY ANSWERS':'THE LAST CALL',[g.win?'At dawn, a thousand windows blink back. For once, the operator’s phone rings. “We were calling to thank you.”':'“Are you still there?” One last voice in the dark. Connect 18 calls to bring the grid back.',g.count+' connected  •  '+g.miss+' missed  •  '+g.relays+' relays',g.score+' points  /  '+archive.length+' of 12 stories heard'],[['NEXT SHIFT',()=>room&&!room.isHost?room.emit('again',{}):start()],['HOME',home]])}
function command(type,i,k=me){
if(joining)cancelDial();if(mode==='wait'||g.win>=0)return
if(mode==='menu'){if(type!==0)return;start(true)}
let id=type===0?g.rows[i].id:type===1&&g.p[k]>=0?g.rows[g.p[k]].id:0
let a=[type,i,id];if(room&&!room.isHost)room.emit('move',a,room.hostPlayerId);else handle(k,a)
tone(type===0?330:175,.065,.08,0,95,'triangle')}
function point(e){let b=can.getBoundingClientRect(),x=(e.clientX-b.left)*1000/b.width,y=(e.clientY-b.top)*H/b.height
return {x,y,i:clamp(Math.round((y/H-.18)/.177),0,4)}}
can.onpointerdown=e=>{let d=point(e);if(d.y<H*.09)return
if(d.x<388){can.setPointerCapture(e.pointerId);command(0,d.i);drag[me]={...d,id:e.pointerId}}
else if(d.x>610)command(1,d.i,local?1:me);else command(2,0)}
can.onpointermove=e=>{let d=point(e);hover=d.x>610?d.i:-1;if(drag[me]?.id===e.pointerId)drag[me]={...d,id:e.pointerId}}
can.onpointerup=e=>{if(drag[me]?.id!==e.pointerId)return;let d=point(e);delete drag[me];hover=-1;if(d.x>610)command(1,d.i,local?1:me)}
can.onpointercancel=()=>drag={}
onkeydown=e=>{if(e.repeat||$('modal').open)return;unlock();let i='12345'.indexOf(e.key),j='asdfg'.indexOf(e.key.toLowerCase())
if(i>=0)command(0,i);if(j>=0)command(1,j,local?1:me);if(e.key==='Escape')command(2,0)}
function roster(){
let ids=room.humans.map(a=>a.playerId);seats=seats.map((a,i)=>{if(ids.includes(a))return a;g.p[i]=-1;return null})
for(let id of ids)if(!seats.includes(id)){let i=seats.indexOf(null);seats[i<0?seats.length:i]=id}
me=Math.max(0,seats.indexOf(room.myPlayerId))}
function sync(s){if(!room||room.isHost||!s?.nw)return
let a=s.nw;if(a.g?.rows?.length!==5||!Array.isArray(a.seats))return
g=structuredClone(a.g);seats=a.seats;me=Math.max(0,seats.indexOf(room.myPlayerId));serial=Math.max(serial,...g.rows.map(p=>p.id))
if(g.uid!==session)begin()}
function connect(){return client??=makeClient({...cfg,storageNamespace:'nw-'+localId,analytics:{enabled:false}})}
async function online(){
if(joining){cancelDial();return}joining=true;ui();let expired=false,clock=setTimeout(()=>{cancelDial();toast('No connection. Solo and local play are available.')},55000);cancelDial=()=>{clearTimeout(clock);expired=true;joining=false;ui()}
try{let api=connect(),r=await(key?api.rooms.join(key):api.rooms.create({name:'Nightwire',isPublic:false,maxPlayers:4}))
if(expired){r.leave();return}
room=r;joining=false;invite=new URL(location.href);invite.searchParams.set('room',r.roomCode)
r.on('move',(a,from)=>{if(room===r&&r.isHost&&Array.isArray(a)&&a.length===3&&a.every(Number.isFinite))handle(seats.indexOf(from),a)})
r.on('again',(_,from)=>{if(room===r&&r.isHost&&g.win>=0&&seats.includes(from))start()})
r.onStatusChange(s=>{if(room===r&&s!=='connected')toast('Signal interrupted')})
r.onStateChange(s=>{if(room===r)sync(s)})
if(r.isHost){roster();start()}else{if(mode==='menu'){mode='wait';ui()}sync(r.state)}
}catch(e){console.warn(String(e).slice(0,100));if(!expired)toast('Room unavailable. Try local play.')}
finally{clearTimeout(clock);if(!expired){joining=false;ui()}}}
function network(){if(!room?.connected||!room.isHost||t-lastNet<.075)return
lastNet=t;roster();room.setRoomState({nw:{seats:[...seats],g:structuredClone(g)}})}
async function copy(){try{await navigator.clipboard.writeText(String(invite));toast('Room link copied')}catch{prompt('Share this private link',String(invite))}}
let cancelDial=()=>{};$('play').onclick=()=>{if(joining)cancelDial();start()};$('multi').onclick=online
$('action').onclick=()=>{if(joining)return;if(mode==='menu'){local=true;start()}else if(room)copy();else home()}
$('sound').onclick=()=>{mute=!mute;music.muted=mute;$('sound').textContent=mute?'♪ OFF':'♪ ON';if(!mute)unlock()}
$('help').onclick=()=>modal('OPERATOR MANUAL',['Connect 18 calls in 60 seconds. Drag a left ticket to the right jack with its number. Two taps work too. Add numbers when interference appears. Ports shuffle at 40 and 20 seconds.','The thin bar is patience. A missed call breaks your chain. Wrong plugs cost one second. Longer chains multiply points.','Local duo: one player selects 1–5, the other completes with A S D F G from top to bottom. Online: select a line, let a partner finish it for a relay bonus. Tap the middle to release a line.',room?'Live shifts continue while this is open.':'Your solo shift pauses here.'],[['BACK'],...(room?[['LEAVE ROOM',home]]:[])])
$('log').onclick=()=>modal('CITY ARCHIVE',archive.length?archive.map(i=>tape[i].join('  /  ')):['Connect calls to save both sides of each conversation.'],[['BACK']])
$('board').onclick=async()=>{let live=cfg.projectId!=='proj_star_arena'&&!window.connectLan
modal('TOP SHIFTS',['This device  •  '+(best.join('  /  ')||'No shifts yet'),live?'Loading global scores…':'Global ranks open on the production iuiu build.'],[['BACK']])
let el=$('modal').querySelectorAll('p')[1];if(live)try{let r=await connect().leaderboards.getTop('global',{limit:5});el.textContent=r.entries.map(a=>a.rank+'. '+a.displayName+' '+a.score).join(' • ')||'No published scores yet'}catch{el.textContent='Global board unavailable'}}
$('modal').oncancel=e=>{if(g.win>=0){e.preventDefault();results()}}
addEventListener('pointerdown',unlock)
function frame(now){
t=now/1000;let dt=Math.min(.25,t-prev);prev=t
if(mode==='live'){
if(room?.isHost&&room.connected||!room&&!$('modal').open)tick(dt)
network();fx()
if(room){$('action').textContent='INVITE • '+room.humans.length+'/4';$('tip').textContent=!room.connected?'Signal lost • reconnecting…':'You are P'+(me+1)+'  /  Finish a partner’s cable for +100'}}
city();hud();draw();requestAnimationFrame(frame)}
reset(true);ui();if(key)online();requestAnimationFrame(frame)
