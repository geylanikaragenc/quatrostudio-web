// No npm dependencies: generated markup is committed for static hosting.
const {execFileSync}=require("node:child_process");
const path=require("node:path");
const cwd=path.resolve(__dirname,"..");
for(const file of ["tools/apply-product-status.cjs","scripts/roadmap-html.cjs","scripts/site-shell.mjs","scripts/inline-csp.cjs"]){
 execFileSync(process.execPath,[file],{cwd,stdio:"inherit"});
}
