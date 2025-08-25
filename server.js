const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect("mongodb+srv://Loki:Nagendrayadav@cluster0.8wh8qvd.mongodb.net/AuthApp?retryWrites=true&w=majority&appName=Cluster0", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Schema for device IDs
const userSchema = new mongoose.Schema({
    deviceId: { type: String, required: true, unique: true }
});

const User = mongoose.model("User", userSchema);

// 🔹 Verify if deviceId exists in DB
app.post("/verify", async (req, res) => {
    try {
        const { deviceId } = req.body;
        const user = await User.findOne({ deviceId });

        if (user) {
            return res.json({ success: true, message: "Welcome 🎉 User verified" });
        } else {
            return res.json({ success: false, message: "User not found. Please contact admin." });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: "Server error", error: err });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
