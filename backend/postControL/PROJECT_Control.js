

const modeL_Project = require("../models/ModelProjects")

const create_Post_Project = async(req,res)=>{
    const newData = modeL_Project({
        picture:req.file.filename,
        title :req.body.title,
        description:req.body.description,
        fulldescription:req.body.fulldescription
    })
    const saveData = await newData.save()
    if (saveData) {
        res.send(saveData)
    }
}

const read_post_Project = async(req, res)=>{
    const getData = await modeL_Project.find()
    if (getData) {
        res.send(getData)
    }
}

const readSingle_Project = async(req,res)=>{
    const readSingleData = await modeL_Project.find(
        {_id:req.params.id}
    )
    if (readSingleData) {
        res.send(readSingleData)
    }
}

const update_Post_Project = async(req,res)=>{
    const putData = await modeL_Project.updateOne(
        {_id:req.params.id},
        {
            $set:{
                picture: req.file ? req.file.filename : undefined,
                title: req.body.title,
                description: req.body.description,
                fulldescription: req.body.fulldescription
            }
        }
    )
    if (putData) {
        res.send("Sucess update your already Updated")
    }
}

const delede_Post_Project = async(req,res)=>{
    const deleteData = await modeL_Project.deleteOne(
        {_id : req.params.id}
    )
    if (deleteData) {
        res.send("Sucess to delete your already deleted")
    }
}

module.exports = {create_Post_Project, read_post_Project , readSingle_Project , update_Post_Project , delede_Post_Project}