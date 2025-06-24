import express from "express";
import axios from "axios";
import multer from "multer";
import fs from "fs"
import path from "path"
import FormData from "form-data"


const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const imagePath = req.file.path;
    const formData = new FormData();
    formData.append("file", fs.createReadStream(imagePath))
    console.log(imagePath)
    const flaskRes = await axios.post("http://localhost:4000/prediction", formData, {
      // image_path: imagePath,
      headers: formData.getHeaders()
    });

    fs.unlinkSync(imagePath)
    res.json({ result: flaskRes.data.result });
  } catch (error) {
    console.error("Error with express requesting: ", error.message)
    res.status(500).json({ error: error.message });
  }
});

export default router;
