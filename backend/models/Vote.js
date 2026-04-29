const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        // The unique property ensures a user ID can only appear in this collection ONCE.
        // This is a strict database-level security measure against double-voting.
        unique: true 
    },
    candidate: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Candidate',
        required: true
    }
}, { timestamps: true });

// Optional: Add a compound index if you ever allow voting in multiple categories/elections later
// voteSchema.index({ user: 1, electionId: 1 }, { unique: true });

const Vote = mongoose.model('Vote', voteSchema);
module.exports = Vote;
