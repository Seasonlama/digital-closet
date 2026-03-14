const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

mongoose.connect("mongodb://127.0.0.1:27017/digitalcloset");

const Clothing = require("./models/Clothing");

const storage = multer.diskStorage({
destination: "uploads/",
filename: (req,file,cb)=>{
cb(null,Date.now()+"-"+file.originalname);
}
});

const upload = multer({storage});


app.post("/upload", upload.single("image"), async(req,res)=>{

const clothing = new Clothing({
category: req.body.category,
image: req.file.filename
});

await clothing.save();

res.json(clothing);

});


app.get("/clothes", async(req,res)=>{
const clothes = await Clothing.find();
res.json(clothes);
});


app.listen(3000, ()=>{
console.log("Server running on port 3000");
});