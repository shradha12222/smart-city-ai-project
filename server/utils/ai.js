import express from "express";
import Complaint from "../models/Complaint.js";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { analyzeIssue } from "../utils/ai.js";
const router = express.Router();

// path fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/add", upload.single("image"), async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    let aiResult = null;

try {
  const raw = await analyzeIssue(req.body.description);

  console.log("AI Response:", raw);

  if (raw) {
    aiResult = JSON.parse(
      raw.replace(/```json/g, "").replace(/```/g, "")
    );
  } else {
    aiResult = {
      issueType: "Other",
      severity: "Low",
    };
  }

} catch (aiErr) {
  console.log("🔥 AI FAILED:", aiErr.message);

  aiResult = {
    issueType: "Other",
    severity: "Low",
  };
}

    const complaint = await Complaint.create({
      title: req.body.title,
      description: req.body.description,
      location: req.body.location,
      imageUrl: req.file?.path || "",

      issueType: aiResult?.issueType || "Other",
      severity: aiResult?.severity || "Low",
    });

    res.status(201).json(complaint);
  } catch (error) {
    console.log("🔥 FINAL ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

// 🔥 GET ALL COMPLAINTS
router.get("/", async (req, res) => {
  const complaints = await Complaint.find();
  res.json(complaints);
});

export default router;