// use for server create and config

const express = require("express")

const notes=[]

const app = express()

app.use(express.json())

app.post("/notes",(req,res)=>{
    // req.push(notes)
    notes.push(req.body)
    console.log(req.body);
    
    res.send("notes created")
})


app.get("/notes",(req,res)=>{
    res.send(notes)
 })

// delete,params is used to get the id from the url and delete the note with that id
app.delete("/notes/:id",(req,res)=>{
    console.log(req.params.id);
    delete notes[req.params.id]
    res.send("note deleted")
})

app.patch("/notes/:id",(req,res)=>{
    console.log(req.params.id);
    notes[req.params.id].title=req.body.title
    notes[req.params.id].Discrp=req.body.Discrp
    // console.log(req.body);
    
    
    
})


module.exports=app 