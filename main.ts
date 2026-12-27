import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
let out = text.replace(/[^\n]+/g, line => [...line].reverse().join(""));
if (out && !out.endsWith("\n")) out += "\n";
fs.writeFileSync("/output/" + name.replace(".in", ".out"), out);
