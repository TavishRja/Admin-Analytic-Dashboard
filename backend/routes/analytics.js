const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
let User;
try {
  User = require('../models/User');
} catch (e) {
  User = null;
}

// Helper: sample in-memory dataset
const sampleUsers = (() => {
  const countries = ['India','USA','UK','Germany','Canada','Australia'];
  const career = ['Fresher','Graduate','Experienced'];
  const out = [];
  for (let i=1;i<=120;i++){
    const country = countries[Math.floor(Math.random()*countries.length)];
    const careerStage = career[Math.floor(Math.random()*career.length)];
    const isPaid = Math.random() > 0.7;
    const cvScore = Math.round(50 + Math.random()*50);
    const analyses = Math.floor(Math.random()*10);
    const rating = Math.ceil(Math.random()*5);
    out.push({
      name: 'User '+i,
      email: 'user'+i+'@example.com',
      country, careerStage, isPaid, cvScore, analysesCount: analyses, feedbackRating: rating
    });
  }
  return out;
})();

async function fetchUsers() {
  if (User && mongoose.connection.readyState === 1) {
    return await User.find().lean();
  }
  return sampleUsers;
}

// Country distribution
router.get('/country-distribution', async (req, res) => {
  const users = await fetchUsers();
  const map = {};
  users.forEach(u => map[u.country] = (map[u.country]||0)+1);
  res.json({ distribution: Object.entries(map).map(([country,count])=>({country,count})) });
});

// CV usage trends (monthly sample)
router.get('/cv-trends', async (req, res) => {
  // sample last 12 months
  const months = [];
  const now = new Date();
  for (let i=11;i>=0;i--){
    const d = new Date(now.getFullYear(), now.getMonth()-i, 1);
    months.push(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`);
  }
  const counts = months.map(()=> Math.floor(20 + Math.random()*80));
  const avgScores = months.map(()=> Math.round(60 + Math.random()*30));
  res.json({ months, counts, avgScores });
});

// Paid vs Free
router.get('/paid-vs-free', async (req, res) => {
  const users = await fetchUsers();
  const paid = users.filter(u=>u.isPaid).length;
  const free = users.length - paid;
  res.json({ paid, free });
});

// Top users
router.get('/top-users', async (req, res) => {
  const users = await fetchUsers();
  const top = users.sort((a,b)=>b.cvScore - a.cvScore).slice(0,10);
  res.json({ top });
});

// KPIs & feedback
router.get('/kpis', async (req, res) => {
  const users = await fetchUsers();
  const totalUsers = users.length;
  const feedbackCount = users.filter(u=>u.feedbackRating>0).length;
  const avgCv = Math.round(users.reduce((s,u)=>s+u.cvScore,0)/users.length);
  const satisfaction = Math.round((users.filter(u=>u.feedbackRating>=4).length / feedbackCount || 0) * 100);
  const career = {};
  users.forEach(u=> career[u.careerStage] = (career[u.careerStage]||0)+1);
  res.json({ totalUsers, feedbackCount, avgCv, satisfaction, career });
});

module.exports = router;
