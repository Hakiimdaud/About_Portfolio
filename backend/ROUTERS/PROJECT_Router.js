
const express = require("express")
const cotrol_Project = require("../postControL/PROJECT_Control")
const uploadpicture = require("../middleware/uploadImage")

const router = express.Router()

router.post("/create/PROJECT",uploadpicture.single("img"),cotrol_Project.create_Post_Project)
router.get("/read/PROJECT",cotrol_Project.read_post_Project)
router.get("/readSingle/PROJECT/:id",cotrol_Project.readSingle_Project)
router.put("/update/PROJECT/:id",uploadpicture.single("img"),cotrol_Project.update_Post_Project)
router.delete("/delete/PROJECT/:id",cotrol_Project.delede_Post_Project)

module.exports= router