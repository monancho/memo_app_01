import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import memoRoutes from "./routes/memoRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// MVP 단계에서는 전체 origin을 허용한다.
// 추후 배포 시에는 특정 프론트엔드 origin만 허용해야 한다.
app.use(cors());

app.use(express.json());

app.use("/memos", memoRoutes);

app.get("/", (req, res) => {
  res.send("Memo API Server is running");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});