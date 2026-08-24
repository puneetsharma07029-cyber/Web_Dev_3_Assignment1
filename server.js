const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.write("Welcome to Node Server");
        res.end();
    }

    else if(req.url === "/about") {
        res.write("About Page");
        res.end();
    }

    else if(req.url === "/contact") {
        res.write("Contact Page");
        res.end();
    }

    else {
        res.write("404 - Page Not Found");
        res.end();
    }
});

server.listen(3000, () => {
    console.log("Server running or Port : 3000");
});