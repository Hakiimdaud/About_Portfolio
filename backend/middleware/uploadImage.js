
const multer = require("multer")

const uploadImage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"document")
    },
    filename:(req,file,cb)=>{
        cb(null, file.originalname)
    }
})

const StorePictures = multer({
    storage : uploadImage
})

module.exports = StorePictures