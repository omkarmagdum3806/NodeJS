const http = require("http");

//web server
const server = http.createServer((req,res) => {
    if(req.url === "/"){
        res.write("This is my home page");
        res.end();
    }
    if(req.url === "/about"){
        res.setHeader("Content-Type","text/plain");     // setting content type plain
        res.write("This is about page");
        res.end();
    }
    if(req.url === "/contact"){
        res.setHeader("Content-Type","text/html");     // setting content type html
        res.write("<h1>This is contact page</h1>");
        res.end();
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Running on PORT ${PORT}`);
    
});