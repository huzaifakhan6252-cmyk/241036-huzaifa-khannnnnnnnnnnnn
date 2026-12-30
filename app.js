const http = require('http');
http.createServer((req, res) => {
    res.end('hello from docker!');

})
.listen(3000);
console.log("servwer running on port 3000");
console.log("Huzaifa Khan");
console.log("Pushing on test")
