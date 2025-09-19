const http = require("http");

// Create our own server
http.createServer((req, res) => {
  // If client visits /api → fetch data from external server
  if (req.url === "/api") {
    http.get("http://jsonplaceholder.typicode.com/posts/1", (apiRes) => {
      let data = "";

      // Collect chunks of data
      apiRes.on("data", (chunk) => {
        data += chunk;
      });

      // When finished, send to browser
      apiRes.on("end", () => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(data);
      });
    }).on("error", (err) => {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Error fetching API: " + err.message);
    });

  } else {
    // Default: just show homepage message
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Welcome! Visit <a href='/api'>/api</a> to see external data.</h1>");
  }
}).listen(5000);

console.log("Server running at http://localhost:5000/");
