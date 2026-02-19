import express from "express"
import { createProduct, deleteProduct, getProduct, updateProduct } from "../controllers/productController.js"
import upload from "../middleware/uploads.js"


const productRoute=express.Router()
productRoute.get("/getProduct",getProduct)
productRoute.post("/createProduct",  upload.single("image"), createProduct)
productRoute.put("/updateProduct/:id",upload.single("image"),updateProduct)
productRoute.delete("/deleteProduct/:id",deleteProduct)


export default productRoute