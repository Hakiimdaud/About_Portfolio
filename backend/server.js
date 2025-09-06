const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const Blog_Router = require("./ROUTERS/BLOG_Router")
const Project_Router = require("./ROUTERS/PROJECT_Router")
const Contact_Router = require("./ROUTERS/CONTACT_Router")

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/My_Portfolio").then(()=>{
    console.log("success Connected full MongoDB");
    
})

app.use(Blog_Router)
app.use(Project_Router)
app.use(Contact_Router)
app.use("/allImages", express.static("document"));

app.listen(9000,()=>console.log("server is running"));


