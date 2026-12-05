const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.get("/", (req,res) =>{
 fs.readdir(`./hisaab`, function(err,files){
if(err) return res.status(500).send(err)
    res.render("index", {files: files});
 })
});


app.get("/create", function (req,res){
    res.render("create");
});


app.get("/hisaab/:filename", function (req,res){
    fs.readFile(`./hisaab/${req.params.filename}`, "utf-8", function(err,filedata){
        if(err)return res.status(500).send(err);
        res.render("hisaab", { filedata ,filename: req.params.filename });   
    })
}); 



app.get("/delete/:filename", function (req,res){
   fs.unlink(`./hisaab/${req.params.filename}`, function(err){
     if(err)return res.status(500).send(err);
     res.redirect("/");   
   })
    });



app.post("/update/:filename", function (req,res){
   fs.writeFile(`./hisaab/${req.params.filename}`,req.body.content , function(err){
     if(err)return res.status(500).send(err);
     res.redirect("/");   
   })
    });

app.post("/createhisaab", function (req,res){

const currentDate = new Date();
 const date = `${currentDate.getDate()} - ${currentDate.getMonth()+1} - ${currentDate.getFullYear()}`
    
 fs.writeFile(`./hisaab/${date}.txt`,req.body.content,function(err){
        if(err)return res.status(500).send(err);
        res.redirect("/");
    })

});


app.get("/edit/:filename", function (req,res){
    fs.readFile(`./hisaab/${req.params.filename}`, "utf-8", function(err,filedata ){
        if(err)return res.status(500).send(err);
        res.render("edit", {filedata, filename : req.params.filename});
    })

});






app.listen(3000);