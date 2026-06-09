const fs = require("fs");
const html = fs.readFileSync("baseMain.html", "utf8");
let imgMatch;
const imgRegex = /<img[^>]+src="([^">]+)"/g;
let i = 0;
fs.mkdirSync("public/images/baseMain", {recursive:true});
while ((imgMatch = imgRegex.exec(html)) !== null) {
  let src = imgMatch[1];
  if (src.startsWith("data:image")) {
    let base64Data = src.split(",")[1];
    fs.writeFileSync(`public/images/baseMain/img${i}.png`, base64Data, "base64");
    console.log(`Saved img${i}.png`);
  }
  i++;
}
const bgRegex = /background-image:\s*url\(([^)]+)\)/g;
let bgMatch;
while ((bgMatch = bgRegex.exec(html)) !== null) {
  let src = bgMatch[1].replace(/["']/g, "");
  if (src.startsWith("data:image")) {
    let base64Data = src.split(",")[1];
    fs.writeFileSync(`public/images/baseMain/bg${i}.png`, base64Data, "base64");
    console.log(`Saved bg${i}.png`);
  }
  i++;
}
