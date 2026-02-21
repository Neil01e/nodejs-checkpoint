const PORT = 3007;
const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end("<h1>Hello World !</h1>");
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
