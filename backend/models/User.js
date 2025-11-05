const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
  name: String,
  email: String,
  password: String,
  country: String,
  careerStage: { type: String, enum: ['Fresher','Graduate','Experienced'], default: 'Fresher' },
  isPaid: { type: Boolean, default: false },
  cvScore: { type: Number, default: 0 },
  analysesCount: { type: Number, default: 0 },
  feedbackRating: { type: Number, default: 0 } // 1..5
});

module.exports = mongoose.model('User', UserSchema);
