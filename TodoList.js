const express = require("express")
const app = express();
const bodyParser = require("body-parser");
const res = require("express/lib/response");

app.use(bodyParser.json());

var todolist = [{
    id: 1,
    Taskname: "Studying"
}, { id: 2, Taskname: "Cooking" }, { id: 3, Taskname: "Cleaning" }]

const taskList = [];
app.get("/todos", function (req, res) {
    for (let i = 0; i < todolist.length; i++) {
        taskList.push(todolist[i].Taskname);
    }
    res.status(200).json({ taskList })
})

app.get("/todos/:id", function (req, resp) {
    const id = parseInt(req.params.id);
    let task = "";
    let found = false;
    for (let i = 0; i < todolist.length; i++) {
        if (id === todolist[i].id) {
            task = todolist[i].Taskname;
            found = true;
            break;
        }
    }
    if (found) {
        resp.status(200).json(task)

    }
    else {
        resp.status(400).send("Id not found!")
    }

})

app.post("/todos",function(req,resp){
    newTask={
        id:todolist.length+1,
        Taskname:req.body.Taskname
    }
    todolist.push(newTask);
    resp.status(201).json(newTask);
})



app.put("/todos/:id",function(req,resp){
    const id =parseInt(req.params.id)
    const updatedTask=req.body;
    for(let i=0;i<todolist.length;i++){
        if(todolist[i].id===id){
            todolist[i].Taskname=updatedTask.Taskname
            return resp.status(200).json(todolist[i])
        }
    }
    resp.status(404).send("TODO not found!")
})

app.delete("/todos/:id", function (req, resp) {
    const id = parseInt(req.params.id);

    for (let i = 0; i < todolist.length; i++) {
        if (todolist[i].id === id) {
            todolist.splice(i, 1); // remove 1 item at index i
            return resp.status(200).send("Todo deleted successfully");
        }
    }

    resp.status(404).send("Todo not found!");
});
app.listen(3001);
