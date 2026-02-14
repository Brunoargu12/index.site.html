
const inicio=new Date("2025-02-02T00:00:00");
setInterval(()=>{
 const agora=new Date();
 let diff=(agora-inicio)/1000;
 let d=Math.floor(diff/86400);diff%=86400;
 let h=Math.floor(diff/3600);diff%=3600;
 let m=Math.floor(diff/60);
 let s=Math.floor(diff%60);
 dias.textContent=d;horas.textContent=h;minutos.textContent=m;segundos.textContent=s;
},1000);

// auto slideshow
let fotos=[...document.querySelectorAll('.foto')];
let i=0;
setInterval(()=>{
 fotos.forEach(f=>f.style.display='none');
 fotos[i].style.display='block';
 i=(i+1)%fotos.length;
},3000);
