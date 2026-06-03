// Copy generated images into the Next.js public/img folder.
import fs from "node:fs";
import path from "node:path";

const SRC = "D:/imart/generated-images";
const DST = "D:/imart/imart-web/public/img";
fs.mkdirSync(DST, { recursive: true });

let n = 0;
for (const f of fs.readdirSync(SRC)) {
  if (!f.endsWith(".png") || f === "access-test.png") continue;
  fs.copyFileSync(path.join(SRC, f), path.join(DST, f));
  n++;
}
console.log(`Copied ${n} images to public/img`);
console.log(fs.readdirSync(DST).join("\n"));
