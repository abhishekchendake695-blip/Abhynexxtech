// Rebuilds the folder structure from flat file names (a__b__c.ts -> a/b/c.ts).
// Google's verification file (googleXXXX.html) is moved into public/ so it is served from the site root.
const fs = require("fs"), path = require("path");
for (const f of fs.readdirSync(".")) {
  if (!fs.statSync(f).isFile()) continue;
  let dest = null;
  if (f.includes("__")) dest = f.split("__").join("/");
  else if (/^google[0-9a-f]+\.html$/i.test(f)) dest = "public/" + f;
  if (!dest) continue;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.renameSync(f, dest);
}
