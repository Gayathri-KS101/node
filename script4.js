const http = require("http");

http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Home Page</h1><p>Welcome to my Node.js server!</p>");
  } 
  else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>About Page</h1><p>This is the about page.</p>");
  } 
  else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Contact Page</h1><p>Email: example@mail.com</p>");
  } 
  else {
    // 404 Page Not Found
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404 Not Found</h1><p>Sorry, this page doesn’t exist.</p>");
  }
}).listen(5000);

console.log("Server running at http://localhost:5000/");
