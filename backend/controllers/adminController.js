const Candidate = require('../models/Candidate');
const Vote = require('../models/Vote');
const User = require('../models/User');

// @desc    Add a new candidate
// @route   POST /api/admin/candidates
// @access  Private/Admin
exports.addCandidate = async (req, res) => {
    try {
        const { name, party, description } = req.body;

        if (!name || !party) {
            return res.status(400).json({ message: 'Name and party are required' });
        }

        const candidate = await Candidate.create({
            name,
            party,
            description
        });

        res.status(201).json(candidate);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete a candidate
// @route   DELETE /api/admin/candidates/:id
// @access  Private/Admin
exports.deleteCandidate = async (req, res) => {
    try {
        const candidate = await Candidate.findById(req.params.id);

        if (!candidate) {
            return res.status(404).json({ message: 'Candidate not found' });
        }

        await candidate.deleteOne();
        res.status(200).json({ message: 'Candidate removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Reset entire election
// @route   POST /api/admin/reset
// @access  Private/Admin
exports.resetElection = async (req, res) => {
    try {
        // 1. Delete all votes
        await Vote.deleteMany({});
        
        // 2. Reset all candidate vote counts to 0
        await Candidate.updateMany({}, { voteCount: 0 });
        
        // 3. Reset all users' isVoted flag to false
        await User.updateMany({}, { isVoted: false });

        res.status(200).json({ message: 'Election has been completely reset.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during reset' });
    }
};
