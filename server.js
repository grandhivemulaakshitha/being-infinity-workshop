const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

console.log("Im in sserver.js");
console.log("iam in vmeg");
app.listen(port, function(){
    console.log("server is runningon port:http://localhost:" + port)
});