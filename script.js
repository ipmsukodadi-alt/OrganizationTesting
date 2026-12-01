/* PC IPM Sukodadi - script.js */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* ===== DATA CONTOH: ganti dengan data asli PC IPM Sukodadi ===== */
/* logo: path file logo bawaan, mis. 'logo.png'; kosong = emblem contoh */
const CFG={logo:'',wa:'62xxxxxxxxxxx',ig:'@nama_instagram',mail:'email@contoh.id',alamat:'Sekretariat PC IPM Sukodadi, Kec. Sukodadi, Kab. Lamongan'};
const AG=[['2026-12-06','Rapat Kerja Cabang','Sekretariat PC IPM','Organisasi'],['2026-12-13','Kajian Pelajar Santai','Masjid setempat','Kajian'],['2026-12-20','Taruna Melati 1','Sekolah Muhammadiyah','Perkaderan'],['2027-01-10','Bakti Sosial dan Bersih Lingkungan','Desa sekitar','Aksi'],['2026-07-18','Milad IPM ke-65','Lapangan desa','Milad']];
/* galeri: [judul, emoji, warna1, warna2, rasio, url foto (opsional)] */
const G=[['Taruna Melati','🔥','#e53935','#b71c1c','1'],['Kajian Santai','🌙','#f5c400','#e08a00','4/5'],['Bakti Sosial','🤝','#1d8fbf','#b71c1c','5/4'],['Literasi Digital','💻','#7a5cf0','#3b2fa0','1'],['Lomba dan Kreasi','🎨','#ff7a59','#d6336c','4/5'],['Olahraga','⚽','#ef5350','#8e1b1b','5/4'],['Milad IPM','🎉','#f5c400','#e53935','1'],['Rapat Kerja','📋','#c62828','#4a0e0e','5/4']];
/* pustaka: [judul, kategori, deskripsi, url, emoji] */
const P=[['Buku Saku IPM','Panduan','Pengenalan dasar organisasi, nilai, dan struktur IPM.','','📘'],['Modul Taruna Melati 1','Modul','Materi perkaderan tingkat dasar untuk kader baru.','','📗'],['Materi Kajian Pelajar','Kajian','Bahan kajian keislaman yang ramah pelajar.','','🕌'],['Majalah Digital','Majalah','Karya jurnalistik pelajar Sukodadi.','','📰'],['Template Surat dan Proposal','Template','Contoh format administrasi organisasi.','','🗂️'],['Panduan Literasi Digital','Panduan','Tips bijak bermedia sosial untuk pelajar.','','💡']];
const CP=[['Ketua Umum','Nama Lengkap','👑'],['Sekretaris Umum','Nama Lengkap','📝'],['Humas dan Media','Nama Lengkap','📣']];
const S1=[['Ketua Umum','👑'],['Sekretaris Umum','📝'],['Bendahara Umum','💰']];
const S2=[['Bidang Perkaderan','🔥'],['Bidang Organisasi','🏛️'],['Bidang Kajian Dakwah Islam','🌙'],['Bidang Pengembangan Ilmu Pengetahuan','📚'],['Bidang Apresiasi Seni Budaya dan Olahraga','🎨'],['Bidang Advokasi dan Lingkungan','🌱']];
const K=['🎓 Taruna Melati','🌙 Kajian Pelajar','🤝 Bakti Sosial','💻 Literasi Digital','🎨 Lomba dan Kreasi','🎤 Debat dan Pidato','📰 Jurnalistik','⚽ Olahraga','🌱 Peduli Lingkungan'];
/* ===== SCRIPT ===== */
const D=new Date(),T=new Date(D-D.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const mo=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'];
const by=(x,y)=>x[0]<y[0]?-1:1;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');if(t.dataset.n)cnt(t);io.unobserve(t)}}),{threshold:.15});
const observe=()=>$$('.page.on .rv:not(.in)').forEach(e=>io.observe(e));
function cnt(el){const b=$('b',el),n=+el.dataset.n;let s=null;(function f(t){s=s||t;const p=Math.min((t-s)/1200,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now())}
const agCard=(a,i)=>`<article class="card ag rv" style="--i:${i}"><div class="dt">${+a[0].slice(8)}<small>${mo[+a[0].slice(5,7)-1]} ${a[0].slice(0,4)}</small></div><div><h3>${a[1]}</h3><p>📍 ${a[2]}</p></div><span class="chip">${a[3]}</span></article>`;
let af='all',pk='Semua',pq='';
function ag(){const L=AG.filter(a=>af=='all'||(af=='up'?a[0]>=T:a[0]<T)).sort(af=='done'?(x,y)=>-by(x,y):by);$('#agL').innerHTML=L.map(agCard).join('')||'<p class="lead">Belum ada agenda.</p>';observe()}
function pus(){$('#pL').innerHTML=P.filter(p=>(pk=='Semua'||p[1]==pk)&&(p[0]+p[2]).toLowerCase().includes(pq)).map((p,i)=>`<article class="card pu rv" style="--i:${i%4}"><i>${p[4]}</i><span class="chip">${p[1]}</span><h3>${p[0]}</h3><p>${p[2]}</p><a class="btn" href="${p[3]||'#pustaka'}" ${p[3]?'target="_blank" rel="noopener"':''}>Buka ↗</a></article>`).join('')||'<p class="lead">Tidak ditemukan.</p>';observe()}
const oc=(s,i)=>`<div class="card oc rv" style="--i:${i}"><b>${s[1]}</b><span class="chip">${s[0]}</span><p>Nama Lengkap</p></div>`;
/* render */
$$('.mr').forEach((r,i)=>r.innerHTML=[...(i?[...K].reverse():K),...(i?[...K].reverse():K)].map(k=>`<span>${k}</span>`).join(''));
$('#hA').innerHTML=AG.filter(a=>a[0]>=T).sort(by).slice(0,3).map(agCard).join('')||'<p class="lead">Agenda berikutnya segera diumumkan.</p>';
$('#gaL').innerHTML=G.map((g,i)=>`<button class="gi rv" data-i="${i}" style="--i:${i%4};--a:${g[2]};--b:${g[3]};--r:${g[4]}">${g[5]?`<img src="${g[5]}" alt="${g[0]}" loading="lazy">`:`<em>${g[1]}</em>`}<span>${g[0]}</span></button>`).join('');
$('#pF').innerHTML=['Semua',...new Set(P.map(p=>p[1]))].map(c=>`<button class="f ${c==pk?'on':''}">${c}</button>`).join('');
$('#o1').innerHTML=oc(S1[0],0);$('#o2').innerHTML=S1.slice(1).map(oc).join('');$('#o3').innerHTML=S2.map(oc).join('');
$('#cpL').innerHTML=CP.map((c,i)=>`<a class="card cp rv" style="--i:${i}" href="https://wa.me/${CFG.wa}" target="_blank" rel="noopener"><b>${c[2]}</b><div><small>${c[0]}</small><h3>${c[1]}</h3><p style="color:var(--gd);font-weight:800">Chat WhatsApp →</p></div></a>`).join('');
$('#inf').innerHTML=`📍 ${CFG.alamat}<br>✉️ ${CFG.mail}<br>📸 ${CFG.ig}`;
$('#yr').textContent=D.getFullYear();
/* events */
$('#aF').onclick=e=>{const b=e.target.closest('.f');if(!b)return;af=b.dataset.f;$$('#aF .f').forEach(x=>x.classList.toggle('on',x==b));ag()};
$('#pF').onclick=e=>{if(e.target.tagName!='BUTTON')return;pk=e.target.textContent;$$('#pF .f').forEach(b=>b.classList.toggle('on',b==e.target));pus()};
$('#pQ').oninput=e=>{pq=e.target.value.toLowerCase();pus()};
$('#gaL').onclick=e=>{const b=e.target.closest('.gi');if(!b)return;const g=G[b.dataset.i],c=$('#lb div');c.style.background=g[5]?`url(${g[5]}) center/cover`:`linear-gradient(135deg,${g[2]},${g[3]})`;c.innerHTML=(g[5]?'':`<em>${g[1]}</em>`)+`<p>${g[0]}</p>`;$('#lb').classList.add('show')};
$('#lb').onclick=()=>$('#lb').classList.remove('show');
addEventListener('keydown',e=>e.key=='Escape'&&$('#lb').classList.remove('show'));
$('#wa').onclick=function(){this.href=`https://wa.me/${CFG.wa}?text=`+encodeURIComponent(`Assalamu’alaikum, saya ${$('#nm').value||'sahabat IPM'}. ${$('#pesan').value}`)};
$('#tg').onclick=e=>{e.stopPropagation();$('#menu').classList.toggle('open')};
$$('.dd>button').forEach(b=>b.onclick=e=>{e.stopPropagation();const d=b.parentNode,o=d.classList.contains('open');$$('.dd').forEach(x=>x.classList.remove('open'));d.classList.toggle('open',!o)});
$$('#menu a').forEach(a=>a.addEventListener('click',()=>$('#menu').classList.remove('open')));
document.addEventListener('click',()=>$$('.dd').forEach(x=>x.classList.remove('open')));
/* router berbasis hash: #beranda #agenda #galeri #pustaka #profil #struktur #kontak */
const R=['beranda','agenda','galeri','pustaka','profil','struktur','kontak'];
function go(){const h=location.hash.slice(1),r=R.includes(h)?h:'beranda';
$$('.page').forEach(p=>{const on=p.id=='p-'+r;p.classList.toggle('on',on);if(!on)$$('.in',p).forEach(e=>e.classList.remove('in'))});
$$('#menu a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')=='#'+r));
$$('.dd').forEach(d=>{d.classList.remove('open');d.classList.toggle('act',!!$('.act',d))});
$('#menu').classList.remove('open');scrollTo(0,0);observe()}
addEventListener('hashchange',go);
/* logo: ganti foto lewat tombol kamera di navigasi (tersimpan di browser perangkat ini) */
const LK='ipm-sukodadi-logo';
function setLogo(src,own){const i=$('#logoImg');i.style.display=src?'block':'none';$('#logoSvg').style.display=src?'none':'block';$('#logoDel').style.display=own?'grid':'none';if(src)i.src=src}
function loadLogo(){let u=null;try{u=localStorage.getItem(LK)}catch(x){}setLogo(u||CFG.logo,!!u)}
$('#logoIn').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{e.target.value='';const im=new Image();im.onload=()=>{const W=im.naturalWidth||256,H=im.naturalHeight||256,k=Math.min(1,256/Math.max(W,H)),c=document.createElement('canvas');c.width=Math.round(W*k);c.height=Math.round(H*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const d=c.toDataURL('image/png');setLogo(d,true);try{localStorage.setItem(LK,d)}catch(x){}};im.src=r.result};r.readAsDataURL(f)};
$('#logoDel').onclick=()=>{try{localStorage.removeItem(LK)}catch(x){}loadLogo()};
ag();pus();go();loadLogo();
