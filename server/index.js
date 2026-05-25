import express from "express"
import dotenv from "dotenv"
dotenv.config();
import cors from "cors"
import { db } from "./config/db.js";
import todoRoutes from "./routes/todo.routes.js"



const PORT = process.env.PORT || 6000
const app = express();


app.use(cors())
app.use(express.json())


app.get("/", async (req,res)=>{
    try {
        const [rows]= await db.query("SELECT 1")
        
        res.json({
            message:"db connected successfully",
            rows,
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:"db connection failed"
        })
        
    }
})

app.use("/todos", todoRoutes)




app.listen(PORT, ()=>{
    console.log(`app is running at ${PORT}`)
})