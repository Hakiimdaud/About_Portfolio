const mongoose = require("mongoose")

const modelBlogSchema = mongoose.Schema({
    picture :{
        type : String,
        required : true
    },
    title:{
        type:String,
        required : true
    },
    description:{
        type: String,
        required :true
    },
    fulldescription:{
        type:String,
        required: true
    }
})
module.exports = mongoose.model("BLOGS",modelBlogSchema)