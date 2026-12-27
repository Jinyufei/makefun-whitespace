import{readFileSync,writeFileSync}from'fs';
const b=readFileSync(process.argv[2]);
const o=Buffer.allocUnsafe(b.length);let j=0,lineStart=true,pending=false;
for(let i=0;i<b.length;i++){const c=b[i];
if(c===10){pending=false;lineStart=true;o[j++]=10;continue}
if(c===32||c===9){if(!lineStart)pending=true;continue}
if(pending){o[j++]=32;pending=false}
lineStart=false;o[j++]=c}
writeFileSync(1,o.subarray(0,j));
