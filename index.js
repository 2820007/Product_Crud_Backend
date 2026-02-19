import express from "express"
import connectDb from "./ConnectDb/connectDb.js"
import productRoute from "./routes/productRoutes.js"
import cors from "cors"



const app=express()
app.use(express.json())
app.use(
    cors({
        origin:["http://localhost:5173", "http://localhost:5174"]
    })
    
)

app.use("/image",express.static("../public/images"))
connectDb()

//baseRoute

app.use("/api/product",productRoute)





app.listen(3000,()=>{
    console.log("app is running on port No 3000")
})