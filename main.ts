import {readdirSync,readFileSync,writeFileSync} from"node:fs";
let name=readdirSync("/input")[0];
let text=readFileSync("/input/"+name)+"";
let out=text.replace(/[^\n]+/g,line=>[...line].reverse().join(""));
writeFileSync("/output/"+name.replace(".in",".out"),out&&!out.endsWith("\n")?out+"\n":out);
