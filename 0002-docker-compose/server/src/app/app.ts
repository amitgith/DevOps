import express from "express";
import morgan from "morgan";
import sendResponse from "../response.utils.js";
const app = express();
app.use(morgan("dev"));
app.get("/api/health", (req, res) => {
  sendResponse(res, 200, "OK");
});
export default app;
