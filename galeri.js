/* galeri.js: panggung otomatis (5 detik), thumbnail, geser, layar penuh */
const ST=$('#stg'),GS=$('#gs'),BAR=$('.gbar');let ci=0,tm;
$('#gt').innerHTML=G.map((g,i)=>{const p=PAL[i%PAL.length];return `<button data-i="${i}" style="--a:${p[0]};--b:${p[1]}" aria-label="${g[0]}">${g[5]?`<img src="${g[5]}" alt="${g[0]}" loading="lazy">`:g[1]}</button>`}).join('');
function show(i){ci=(i+G.length)%G.length;const g=G[ci],p=PAL[ci%PAL.length];
GS.style.background=`linear-gradient(135deg,${p[0]},${p[1]})`;GS.classList.toggle('foto',!!g[5]);
GS.innerHTML=(g[5]?`<img src="${g[5]}" alt="${g[0]}">`:`<em>${g[1]}</em>`)+`<span>${g[0]}</span>`;
[GS,BAR].forEach(e=>{e.style.animation='none';void e.offsetWidth;e.style.animation=''});
$$('#gt button').forEach((b,j)=>b.classList.toggle('on',j==ci));
clearInterval(tm);tm=setInterval(()=>show(ci+1),5000)}
$('#gp').onclick=()=>show(ci-1);$('#gn').onclick=()=>show(ci+1);
$('#gt').onclick=e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)};
ST.onclick=e=>{if(!e.target.closest('button'))ST.classList.add('full')};
$('#gx').onclick=()=>ST.classList.remove('full');
let sx=0;ST.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});ST.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(ci+(dx<0?1:-1))});
addEventListener('keydown',e=>{if(e.key=='Escape')ST.classList.remove('full');if(e.key=='ArrowRight')show(ci+1);if(e.key=='ArrowLeft')show(ci-1)});
show(0);observe();
