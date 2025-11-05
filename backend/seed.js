/*
Seed script to insert demo users into MongoDB. Usage:
  MONGODB_URI=mongodb://localhost:27017/admin-dashboard node seed.js
*/
const mongoose = require('mongoose');
const User = require('./models/User');
const MONGODB_URI = process.env.MONGODB_URI || '';
if (!MONGODB_URI) {
  console.error('Please set MONGODB_URI to seed real DB. This script will not run without it.');
  process.exit(1);
}

mongoose.connect(MONGODB_URI).then(async () => {
  console.log('Connected. Seeding...');
  await User.deleteMany({});
  const countries = ['India','USA','UK','Germany','Canada','Australia'];
  const career = ['Fresher','Graduate','Experienced'];
  const docs = [];
  for (let i=1;i<=200;i++){
    docs.push({
      name: 'User '+i,
      email: 'user'+i+'@example.com',
      password: 'pass'+i,
      country: countries[Math.floor(Math.random()*countries.length)],
      careerStage: career[Math.floor(Math.random()*career.length)],
      isPaid: Math.random()>0.7,
      cvScore: Math.round(40 + Math.random()*60),
      analysesCount: Math.floor(Math.random()*20),
      feedbackRating: Math.ceil(Math.random()*5)
    });
  }
  await User.insertMany(docs);
  console.log('Seeded', docs.length, 'users');
  process.exit(0);
}).catch(err=>{
  console.error('Failed to seed:', err);
});
