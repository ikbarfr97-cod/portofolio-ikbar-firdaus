// Membaca semua gambar di folder images/ dan membuat src/assets.js (data URI base64).
// Nama file tanpa ekstensi = nama kunci yang dipakai di kode (contoh: foto.webp -> A.foto)
import fs from 'fs';
const mime={webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',svg:'image/svg+xml'};
const out={};
for(const f of fs.readdirSync('images')){
  const ext=f.split('.').pop().toLowerCase(),name=f.replace(/\.[^.]+$/,'');
  if(!mime[ext])continue;
  out[name]=`data:${mime[ext]};base64,`+fs.readFileSync('images/'+f).toString('base64');
}
fs.writeFileSync('src/assets.js','export default '+JSON.stringify(out));
console.log(Object.keys(out).length+' gambar ditulis ke src/assets.js');
