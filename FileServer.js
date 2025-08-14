const express=require("express")
const app=express();
const path=require("path")
const fs =require("fs");


const filesDir=path.join(__dirname,"Text folder")
console.log(filesDir)


app.get("/files",function(req,res){
    fs.readdir(filesDir,function(err,data){
        if(err){
            res.status(500).send("Unable to read directory!")
        }
        else{
            res.status(200).send(data);
        }
    })
})

app.get("/files/:filename", function (req, res) {
  const filepath = path.join(filesDir, req.params.filename);

  fs.readFile(filepath, "utf8", function (err, data) {
    if (err) {
      return res.status(404).send("File not found");
    }
    else{
    res.status(200).send(data);
    }
  });
});


app.use(function(req,res){
    res.status(400).send("Route not found !")
})

// fs.readdir("./node_modules",(err,files)=>{
//     console.log(files)

// })



// fs.readFile("Abc.txt","utf-8",(err,data)=>{
//     console.log(data);

// })


app.listen(4001)
