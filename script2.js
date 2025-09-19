const http = require("http");
const fs = require("fs");

http.createServer((req, res) => {
  fs.readFile("index.html", (err, data) => {
    if (err) {
      res.writeHead(404, {"Content-Type": "text/plain"});
      res.end("404 Not Found");
    } else {
      res.writeHead(200, {"Content-Type": "text/html"});
      res.write(data);
      res.end();
      console.log("File contents:\n", data.toString()); // ✅ log inside callback
    }
  });
}).listen(5000);

console.log("Server running at http://localhost:5000/");
