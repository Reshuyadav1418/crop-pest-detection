// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import multer from "multer";
// import dotenv from "dotenv";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// // MongoDB connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch(err => console.log(err));

// // Setup multer for image upload
// const storage = multer.memoryStorage();
// const upload = multer({ storage: storage });

// // Dummy pest detection API
// app.post("/api/upload", upload.single("file"), (req, res) => {
//   const pests = ["Aphid", "Whitefly", "Red Spider Mite", "Leaf Miner"];
//   const randomPest = pests[Math.floor(Math.random() * pests.length)];
  
//   res.json({
//     pest: randomPest,
//     confidence: (Math.random() * (0.99 - 0.7) + 0.7).toFixed(2),
//     severity: ["Low", "Medium", "High"][Math.floor(Math.random() * 3)],
//   });
// });

// const PORT = 5000;
// app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));



import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import Detection from "./models/Detection.js";   // ✅ नया import

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// Setup multer for image upload
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// ✅ Updated API: अब DB में भी save होगा
app.post("/api/upload", upload.single("file"), async (req, res) => {
  try {
    const pests = ["Aphid", "Whitefly", "Red Spider Mite", "Leaf Miner"];
    const randomPest = pests[Math.floor(Math.random() * pests.length)];

    const result = {
      pest: randomPest,
      confidence: (Math.random() * (0.99 - 0.7) + 0.7).toFixed(2),
      severity: ["Low", "Medium", "High"][Math.floor(Math.random() * 3)],
    };

    // ✅ MongoDB में save करो
    const record = new Detection(result);
    await record.save();

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
