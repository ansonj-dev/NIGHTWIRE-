// Only loaded by the optional private LAN server.
function connectLan(key='new'){return new Promise((resolve,reject)=>{
let socket=new WebSocket('ws://'+location.host+'/'+key),events={}
function send(type,data){if(socket.readyState===1)socket.send(JSON.stringify({type,data}))}
let r={connected:false,leave:()=>socket.close(),on:(e,f)=>events[e]=f,onStateChange:f=>events.snap=f,onStatusChange:f=>events.status=f,emit:send,setRoomState:d=>send('snap',d)}
socket.onmessage=e=>{let m=JSON.parse(e.data)
if(m.ids){Object.assign(r,{roomCode:m.k,myPlayerId:m.id,humans:m.ids.map(playerId=>({playerId})),isHost:m.ids[0]===m.id,hostPlayerId:m.ids[0],connected:true});resolve(r)}
else events[m.type]?.(m.data,m.id)}
socket.onclose=()=>{r.connected=false;events.status?.('disconnected');reject(Error('Room closed'))}
})}
window.makeClient=()=>({rooms:{create:()=>connectLan(),join:connectLan}})
