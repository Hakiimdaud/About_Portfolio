
const express = require("express")
const cotrol_BLOG = require("../postControL/BLOG_Control")
const uploadpicture = require("../middleware/uploadImage")

const router = express.Router()

router.post("/create/BLOG",uploadpicture.single("img"),cotrol_BLOG.create_Post_Blog)
router.get("/read/BLOG",cotrol_BLOG.read_post_Blog)
router.get("/readSingle/BLOG/:id",cotrol_BLOG.readSingle_Blog)
router.put("/update/BLOG/:id",uploadpicture.single("img"),cotrol_BLOG.update_Post_Blog)
router.delete("/delete/BLOG/:id",cotrol_BLOG.delede_Post_Blog)

module.exports= router