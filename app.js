
const wcDate=new Date('2026-06-11');
setInterval(()=>{
let d=Math.floor((wcDate-new Date())/86400000);
document.getElementById('countdown').innerText='🏆 '+d+' Days Left';
},1000);
function searchChannel(){
let v=document.getElementById('search').value.toLowerCase();
document.querySelectorAll('.channel').forEach(c=>c.style.display=c.innerText.toLowerCase().includes(v)?'block':'none');
}
let hls;
function playStream(url){
const video=document.getElementById('video');
if(hls){hls.destroy();}
hls=new Hls();hls.loadSource(url);hls.attachMedia(video);
}
if('serviceWorker' in navigator){navigator.serviceWorker.register('service-worker.js');}
