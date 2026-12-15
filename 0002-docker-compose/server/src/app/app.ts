import express from "express";
import morgan from "morgan";
const app = express();
app.use(morgan("dev"));
app.get("/api/health",(req,res)=>{
    
})
export default app;
