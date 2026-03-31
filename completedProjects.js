

// --- نموذج المشاريع المكتملة (Completed Projects Model) ---
const mongoose = require( 'mongoose' );
const completedProjectsSchema = new mongoose.Schema( {
  title: String,
  type: String,
  category: String,
  targetBudget: Number,
  currentFunding: Number,
  minContribution: Number,
  expectedROI: String,
  description: String,
  image: String
} );

const CompletedProject = mongoose.model( 'CompletedProject', completedProjectsSchema );

module.exports = CompletedProject;
