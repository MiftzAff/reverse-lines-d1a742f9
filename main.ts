import fs from"node:fs";
const name=fs.readdirSync("/input")[0];
const text=fs.readFileSync("/input/"+name,"utf8");
const lines=text.split("\n");
if(!lines.at(-1))lines.pop();
const answer=text?lines.map(row=>[...row].reverse().join("")).join("\n")+"\n":"";
fs.writeFileSync("/output/"+name.slice(0,-3)+".out",answer);
