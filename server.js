var express=require("express");
var app = express();
var port = process.env.PORT || 3000;

app.arguments(express.static("frontend"));

app.listen(port,function(){
    console.log("server is running on port : http://localhost:" + port);
});