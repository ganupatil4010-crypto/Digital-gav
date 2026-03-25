require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// ──────────────────────────────────────────────
// Routes
// ──────────────────────────────────────────────

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Digital Gaon server is running 🚀" });
});

// Save user profile (can also be done direct from client via Firestore SDK,
// but this route is here for server-side validation / future expansion)
app.post("/api/users/profile", async (req, res) => {
  try {
    const { name, village, phone, uid } = req.body;

    if (!name || !village || !phone || !uid) {
      return res.status(400).json({ error: "All fields are required." });
    }

    // TODO: Initialize Firebase Admin and write to Firestore here
    // const admin = require('./firebaseAdmin');
    // await admin.firestore().collection('users').doc(uid).set({ name, village, phone });

    res.json({ success: true, message: "Profile saved successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error. Please try again." });
  }
});

// Get user profile
app.get("/api/users/:uid", async (req, res) => {
  try {
    const { uid } = req.params;

    // TODO: fetch from Firestore via Admin SDK
    res.json({ exists: false, message: "Connect Firebase Admin to enable this." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
