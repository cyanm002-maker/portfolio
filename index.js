const express = require("express");
const app = express();
const path = require("path");

app.use(express.static(path.join(__dirname, "frontend")));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, './frontend/code.html'));
});

app.get('/code1.html',(req,res)=>{
    res.sendFile(path.join(__dirname,'./frontend/code1.html'))
});

app.get('/code3.html',(req,res)=>{
    res.sendFile(path.join(__dirname,'./frontend/code3.html'))
});

app.listen(3000)