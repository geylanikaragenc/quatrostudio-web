// Rehash only inline scripts while preserving the existing script-src allowlist.
const fs=require("node:fs");
const crypto=require("node:crypto");
for(const dir of [".","en","de"]){
 for(const f of ["index.html","gunluk.html","iletisim.html"]){
  const p=dir+"/"+f, src=fs.readFileSync(p,"utf8");
  const hashes=Array.from(src.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi),m=>m[1]).filter(s=>s.trim()).map(s=>"'sha256-"+crypto.createHash("sha256").update(s.replace(/\r\n?/g,"\n")).digest("base64")+"'");
  fs.writeFileSync(p,src.replace(/script-src 'self'(?: 'sha256-[^']+')+;/,"script-src 'self' "+Array.from(new Set(hashes)).join(" ")+";"));
 }
}
