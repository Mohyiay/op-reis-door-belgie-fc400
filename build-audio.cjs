// Build only: decode the pre-generated Dutch question recordings. No network or dependencies.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const out=path.join(__dirname,'dist'),audio=path.join(out,'audio');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(audio,{recursive:true});
fs.copyFileSync(path.join(__dirname,'index.html'),path.join(out,'index.html'));
const expected=new Set(["f1","f2","f3","f4","f5","f6","f7","f8","f9","phome","phomemap","pcount","p1","c1","cm1","w1","p2","c2","cm2","w2","p7","c7","cm7","w7","p4","c4","cm4","w4","p8","c8","cm8","w8","p9","c9","cm9","w9","p6","c6","cm6","w6","p5","c5","cm5","w5","p10","c10","cm10","w10","p3","c3","cm3","w3","nNederland","eNederland","nFrankrijk","eFrankrijk","nDuitsland","eDuitsland","nLuxemburg","eLuxemburg","nNoordzee","eNoordzee","list","sea","landgrens","provgrens","stip","north","wb","wh"]),seen=new Set();
for(let i=1;i<=7;i++){const records=JSON.parse(fs.readFileSync(path.join(__dirname,'audio-source','part-'+i+'.json'),'utf8'));
 for(const r of records){if(!expected.has(r.id)||seen.has(r.id))throw Error('Unknown or duplicate recording: '+r.id);
 const bytes=Buffer.from(r.data,'base64');if(bytes.length!==r.size||crypto.createHash('sha256').update(bytes).digest('hex')!==r.hash)throw Error('Corrupt recording: '+r.id);
 fs.writeFileSync(path.join(audio,r.id+'.mp3'),bytes);seen.add(r.id);
 }}
if(seen.size!==expected.size)throw Error('Missing audio recordings');
console.log('Verified '+seen.size+' Dutch MP3 question recordings.');
