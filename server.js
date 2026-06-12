const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    let filePath = "./public" + req.url;
    if (req.url === "/") filePath = "./public/index.html";

    const ext = path.extname(filePath);

    const mimeTypes = {
        ".html": "text/html",
        ".js": "application/javascript",
        ".json": "application/json"
    };

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end("404 - Not found");
        } else {
            res.writeHead(200, { "Content-Type": mimeTypes[ext] || "text/plain" });
            res.end(content);
        }
    });
});

server.listen(3000, () => {
    console.log("Szerver fut: http://localhost:3000");
});
