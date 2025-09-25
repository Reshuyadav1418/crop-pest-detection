
// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import multer from "multer";
// import dotenv from "dotenv";
// import Detection from "./models/Detection.js";   // ✅ नया import

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// // MongoDB connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch(err => console.log(err));

// // Setup multer for image upload
// const storage = multer.memoryStorage();
// const upload = multer({ storage: storage });

// // ✅ Updated API: अब DB में भी save होगा
// app.post("/api/upload", upload.single("file"), async (req, res) => {
//   try {
//     const pests = ["Aphid", "Whitefly", "Red Spider Mite", "Leaf Miner"];
//     const randomPest = pests[Math.floor(Math.random() * pests.length)];

//     const result = {
//       pest: randomPest,
//       confidence: (Math.random() * (0.99 - 0.7) + 0.7).toFixed(2),
//       severity: ["Low", "Medium", "High"][Math.floor(Math.random() * 3)],
//     };

//     // ✅ MongoDB में save करो
//     const record = new Detection(result);
//     await record.save();

//     res.json(result);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// const PORT = 5000;


// // Get all detection records
// app.get("/api/records", async (req, res) => {
//   try {
//     const records = await Detection.find().sort({ createdAt: -1 }); // latest first
//     res.json(records);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// });






// app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));









// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import multer from "multer";
// import dotenv from "dotenv";
// import fetch from "node-fetch";
// import FormData from "form-data";
// import Detection from "./models/Detection.js";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch(err => console.log(err));

// const storage = multer.memoryStorage();
// const upload = multer({ storage: storage });

// app.post("/api/upload", upload.single("file"), async (req, res) => {
//   try {
//     // Prepare form data to send to ML server
//     const formData = new FormData();
//     formData.append("file", req.file.buffer, "image.jpg");

//     // Call Python ML server
//     const mlRes = await fetch("http://localhost:8000/predict", {
//       method: "POST",
//       body: formData,
//     });

//     const result = await mlRes.json();

//     // Save result in MongoDB
//     const record = new Detection(result);
//     await record.save();

//     // Send ML result to frontend
//     res.json(result);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// const PORT = 5000;

// // Get all detection records
// app.get("/api/records", async (req, res) => {
//   try {
//     const records = await Detection.find().sort({ createdAt: -1 });
//     res.json(records);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));







import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import fetch from "node-fetch";
import FormData from "form-data";
import Detection from "./models/Detection.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

app.post("/api/upload", upload.single("file"), async (req, res) => {
  try {
    const formData = new FormData();
    formData.append("file", req.file.buffer, "image.jpg");

    const mlRes = await fetch("http://localhost:8000/predict", {
      method: "POST",
      body: formData,
    });

    const result = await mlRes.json();

    // Save result (including remedy) to MongoDB
    const record = new Detection(result);
    await record.save();

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/api/records", async (req, res) => {
  try {
    const records = await Detection.find().sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));




