// import mongoose from "mongoose";

// const detectionSchema = new mongoose.Schema({
//   pest: String,
//   confidence: Number,
//   severity: String,
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// export default mongoose.model("Detection", detectionSchema);




import mongoose from "mongoose";

const detectionSchema = new mongoose.Schema({
  pest: String,
  confidence: Number,
  severity: String,
  remedy: String,      // ✅ Added field
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Detection", detectionSchema);
