import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());

app.get("/me", async (req, res) => {
  try {
    const { data } = await axios.get("https://catfact.ninja/fact", {
      timeout: 5000,
    });

    const response = {
      status: "success",
      user: {
        email: "youremail@example.com",
        name: "Your Full Name",
        stack: "Node.js/Express",
      },
      timestamp: new Date().toISOString(),
      fact: data.fact || "No cat fact available right now",
    };

    res.setHeader("Content-Type", "application/json");
    return res.status(200).json(response);
  } catch (error) {
    console.error("Cat Facts API failed:", error.message);
    return res.status(502).json({
      status: "error",
      message: "Failed to fetch cat fact. Please try again later.",
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
