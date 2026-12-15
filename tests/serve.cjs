const http = require("node:http"),
  fs = require("node:fs"),
  path = require("node:path");
const root = path.resolve(__dirname, "../out");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".txt": "text/plain",
};
const server = http.createServer((req, res) => {
  try {
    const p = new URL(req.url, "http://localhost").pathname;
    let file = path.resolve(root, "." + decodeURIComponent(p));
    if (!file.startsWith(root + path.sep) && file !== root)
      throw Error("Outside site");
    if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    const stat = fs.statSync(file);
    if (!stat.isFile()) throw Error("Missing");
    res.writeHead(200, {
      "content-type": types[path.extname(file)] || "application/octet-stream",
      "content-length": stat.size,
    });
    fs.createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    res.end(
      fs.existsSync(path.join(root, "404.html"))
        ? fs.readFileSync(path.join(root, "404.html"))
        : "Run npm run build first.",
    );
  }
});
if (require.main === module)
  server.listen(Number(process.env.PORT || 3250), "127.0.0.1", () =>
    console.log(
      "Serving production build on http://127.0.0.1:" + server.address().port,
    ),
  );
module.exports = server;
