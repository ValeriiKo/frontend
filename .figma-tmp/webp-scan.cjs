const fs = require("fs"), path = require("path");
function webpSize(b){ if(b.toString("ascii",0,4)!=="RIFF")return null; const fmt=b.toString("ascii",8,12);
 if(fmt==="VP8X"){const w=1+(b[24]|(b[25]<<8)|(b[26]<<16));const h=1+(b[27]|(b[28]<<8)|(b[29]<<16));return [w,h];}
 if(fmt==="VP8L"){const n=b.readUInt32LE(21);const w=(n&0x3FFF)+1;const h=((n>>14)&0x3FFF)+1;return [w,h];}
 if(fmt==="VP8 "){const w=b.readUInt16LE(26)&0x3FFF;const h=b.readUInt16LE(28)&0x3FFF;return [w,h];}
 return null;}
function walk(d,out=[]){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p,out);else if(e.name.toLowerCase().endsWith(".webp"))out.push(p);}return out;}
const dir=process.argv[2]||"D:/Dev/VeronaMed/Server/home/bitrix/www/upload";
for(const f of walk(dir)){try{const b=fs.readFileSync(f);const s=webpSize(b);if(s&&s[1]>s[0]&&b.length>20000)console.log(s[0]+"x"+s[1], b.length, f);}catch{}}
