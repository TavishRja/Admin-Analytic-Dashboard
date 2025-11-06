import fs from "fs";
import path from "path";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/api/admin/stats", (req, res) => {
  res.json({
    totalUsers: 500,
    avgCvScore: 78,
    totalAnalyses: 700,
    feedbackCount: 320,
    
    paidUsers: 120,
    freeUsers: 380,
    
    monthlyAnalysis: [
      { month: "Jan", analyses: 100 },
      { month: "Feb", analyses: 150 },
      { month: "Mar", analyses: 200 },
      { month: "Apr", analyses: 250 },
    ],
    
    countryUsers: [
      { name: "India", value: 300 },
      { name: "US", value: 90 },
      { name: "UK", value: 50 },
      { name: "Canada", value: 60 },
    ],
    careerStage: [
      { stage: "Fresher", value: 200 },
      { stage: "Graduate", value: 180 },
      { stage: "Experienced", value: 120 }
    ],
     feedbackAnalytics: [
      { label: "Positive", value: 210 },
      { label: "Neutral", value: 70 },
      { label: "Negative", value: 40 }
    ]
  });
});


app.get("/api/stats", (req, res) => {
  const filePath = path.join(process.cwd(), "data", "stats.json");
  
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.log("error reading stats file", err);
      return res.status(500).json({ error: "file read error" });
    }
    res.json(JSON.parse(data));
  });
});

app.get("/api/top-users", (req, res) => {
  const topUsers = [
    { id: 1, name: "Amit Sharma", score: 95 },
    { id: 2, name: "Priya Verma", score: 92 },
    { id: 3, name: "Rohan Das", score: 89 },
    { id: 4, name: "Sneha Gupta", score: 85 },
    { id: 5, name: "Kunal Mehta", score: 81 },
  ];
  res.json(topUsers);
});




app.post("/api/login", (req, res) => {
  // for now static
  res.json({
    success: true,
    token: "admin123",
    role: "admin"
  });
});

// app.listen(5000, () => console.log("Backend running on http://localhost:5000"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
