/* struktur.js: bagan pimpinan cabang. Format di data.js: [jabatan, emoji, nama, foto] (nama dan foto boleh dikosongkan) */
const oc=s=>`<div class="oc"><b${s[3]?' class="ft"':''}>${s[3]?`<img src="${s[3]}" alt="${s[2]||s[0]}" loading="lazy" onerror="this.parentNode.className='';this.parentNode.textContent='${s[1]}'">`:s[1]}</b><span class="chip">${s[0]}</span><p>${s[2]||'Nama Lengkap'}</p></div>`;
$('#o1').innerHTML=oc(S1[0]);$('#o2').innerHTML=S1.slice(1).map(oc).join('');$('#o3').innerHTML=S2.map(oc).join('');
observe();
