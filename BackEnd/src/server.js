import express from "express";
import tasksRouter from "./routes/tasksRouters.js";
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";


dotenv.config();
const PORT=process.env.PORT || 5001;

const app = express();


//Middleware


app.use(express.json());

// app.use(cors({origin:"http://localhost:5173"}));
app.use(cors());

app.get("/", (req, res) => {
    res.send("Backend đang chạy ngon lành! 🚀");
})
app.use("/api/tasks",tasksRouter)
connectDB().then(()=>{
app.listen(PORT,()=>{
    console.log(`Server da chayj tren cong ${PORT} `);
    });
});



