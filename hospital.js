const express=require("express");
// const { useEffect } = require("react");
const app=express();

var users=[{
    name:"John",
    kidneys:[{
        healthy:false
    }]
}];

app .use(express.json());

app.get("/",function(req,res){
    const johnkidneys=users[0].kidneys;
    // console.log(johnkidneys);
    const numberofkidneys=johnkidneys.length;
    let numberofhealthykidneys=0;
    for(let i=0;i<johnkidneys.length;i++){
        if(johnkidneys[i].healthy){
            numberofhealthykidneys+=1;
        }
    }
    const numberofUnhealthykidneys=numberofkidneys-numberofhealthykidneys;
    res.json({
        numberofkidneys,
        numberofhealthykidneys,
        numberofUnhealthykidneys
    })
})


app.post("/",function(req,res){
    const isHealthy=req.body.isHealthy;
    users[0].kidneys.push({
        healthy:isHealthy
    })
    res.json({
        msg:"Done!"
    })
})

app.put("/",function(req,res){
    if(allhealthy()==false){
        for(let i=0;i<users[0].kidneys.length;i++){
            users[0].kidneys[i].healthy=true;
        }
        res.json({});
    }
    else{
        res.status(411).json({
            "msg":"You already have healthy kidneys!"
        })
    }
    

})

app.delete("/",function(req,res){
    if(oneUnhealthykidney()){
        const newKidneys=[];
        for(let i=0;i<users[0].kidneys.length;i++){
            if(users[0].kidneys[i].healthy){
                newKidneys.push(users[0].kidneys[i]);
        }
    }
        users[0].kidneys=newKidneys;
        res.json({msg:"done"});
    }else{
        res.status(411).json({
            msg: "You have no bad kidneys!"
        });

    }
    
})

function oneUnhealthykidney(){
    let atleastoneUnhealthykidney=false;
    for(let i=0;i<users[0].kidneys.length;i++){
        if(!users[0].kidneys[i].healthy){
            atleastoneUnhealthykidney=true;
        }
    }
    return atleastoneUnhealthykidney;
}

function allhealthy(){
    let allhealthykidneys=false;
    for(let i=0;i<users[0].kidneys.length;i++){
        if(users[0].kidneys[i].healthy){
            allhealthykidneys=true;
        }
    }
    return allhealthykidneys;
}
app.listen(4000);

