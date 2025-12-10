// models/DSAQuestion.js
const mongoose= require("mongoose");

const dsaQuestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  topic: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true
  },
  leetcodeUrl: String,
  tags: [String],
  companies: [String],
  hints: [String],
  solution: {
    approach: String,
    timeComplexity: String,
    spaceComplexity: String,
    code: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('DSAQuestion', dsaQuestionSchema);
