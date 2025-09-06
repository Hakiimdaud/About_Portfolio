
const modeL_Blogs = require("../models/ModelBlog")

const create_Post_Blog = async(req,res)=>{
    const newData = modeL_Blogs({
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

const read_post_Blog = async(req, res)=>{
    const getData = await modeL_Blogs.find()
    if (getData) {
        res.send(getData)
    }
}

const readSingle_Blog = async(req,res)=>{
    const readSingleData = await modeL_Blogs.find(
        {_id:req.params.id}
    )
    if (readSingleData) {
        res.send(readSingleData)
    }
}

const update_Post_Blog = async(req,res)=>{
    const putData = await modeL_Blogs.updateOne(
        {id_:req.params.id},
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

const delede_Post_Blog = async(req,res)=>{
    const deleteData = await modeL_Blogs.deleteOne(
        {_id : req.params.id}
    )
    if (deleteData) {
        res.send("Sucess to delete your already deleted")
    }
}

module.exports = {create_Post_Blog , read_post_Blog , readSingle_Blog , update_Post_Blog , delede_Post_Blog}