const Vote = require('../models/Vote');
const User = require('../models/User');
const Candidate = require('../models/Candidate');
const mongoose = require('mongoose');
const crypto = require('crypto');

const sendEmail = require('../utils/sendEmail');

// @desc    Request an OTP for voting
// @route   POST /api/votes/request-otp
// @access  Private
exports.requestOTP = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        
        if (user.isVoted) {
            return res.status(400).json({ message: 'You have already voted.' });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        
        // Hash it for DB storage (simple hash for OTP is okay)
        const hashedOtp = crypto.createHash('sha256').update(otp).digest('hex');
        
        user.otpToken = hashedOtp;
        user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes expiry
        await user.save();

        // Send Email with OTP
        const message = `
          <h1>Your Voting OTP Verification Code</h1>
          <p>Please use the following 6-digit code to cast your vote. This code is valid for 10 minutes.</p>
          <h2 style="background: #f4f4f4; padding: 10px; border-radius: 5px; display: inline-block;">${otp}</h2>
          <p>If you did not request this, please ignore this email.</p>
        `;

        try {
            await sendEmail({
                email: user.email,
                subject: 'Your Voting Secure Verification Code',
                html: message
            });

            console.log(`\n========================================`);
            console.log(`📧 Real email sent to ${user.email}`);
            console.log(`========================================\n`);

            res.status(200).json({ 
                message: 'OTP sent successfully. Please check your email.',
                // devOtp has been removed since real emails are now sent!
            });
        } catch (emailError) {
            console.error('Email could not be sent', emailError);
            user.otpToken = undefined;
            user.otpExpires = undefined;
            await user.save({ validateBeforeSave: false });

            return res.status(500).json({ message: 'Email could not be sent. Please try again.' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error requesting OTP' });
    }
};

// @desc    Cast a vote (Requires OTP)
// @route   POST /api/votes
// @access  Private (Requires Token)
exports.castVote = async (req, res) => {
    // Start a MongoDB session for an atomic transaction
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const userId = req.user.id;
        const { candidateId, otp } = req.body;

        // Step 1: Validate input
        if (!candidateId || !otp) {
            return res.status(400).json({ message: 'Please provide a candidate ID and OTP' });
        }

        // Step 2: Check if candidate exists
        const candidate = await Candidate.findById(candidateId).session(session);
        if (!candidate) {
            return res.status(404).json({ message: 'Candidate not found' });
        }

        // Step 3: Check User and OTP
        const user = await User.findById(userId).session(session);
        if (user.isVoted) {
            return res.status(400).json({ message: 'You have already cast your vote' });
        }

        // Verify OTP
        const hashedOtp = crypto.createHash('sha256').update(otp).digest('hex');
        if (user.otpToken !== hashedOtp || user.otpExpires < Date.now()) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // Check the Vote collection directly as a fallback
        const existingVote = await Vote.findOne({ user: userId }).session(session);
        if (existingVote) {
            return res.status(400).json({ message: 'You have already cast your vote' });
        }

        // Step 4: Create the Vote Document (Links User to Candidate)
        const newVote = await Vote.create([{
            user: userId,
            candidate: candidateId
        }], { session });

        // Step 5: Update the Candidate's total vote count
        candidate.voteCount += 1;
        await candidate.save({ session });

        // Step 6: Mark the User as having voted and clear OTP
        user.isVoted = true;
        user.otpToken = undefined;
        user.otpExpires = undefined;
        await user.save({ session });

        // Commit the transaction - if anything failed above, it aborts and rolls back
        await session.commitTransaction();
        session.endSession();

        // Step 7: Return Success
        res.status(201).json({
            success: true,
            message: 'Your vote has been securely cast!',
            voteId: newVote[0]._id
        });

    } catch (error) {
        // If an error occurs (like a duplicate key error), abort the transaction
        await session.abortTransaction();
        session.endSession();

        console.error('Voting error:', error);
        
        // Handle MongoDB duplicate key error specifically
        if (error.code === 11000) {
            return res.status(400).json({ message: 'You have already cast your vote' });
        }

        res.status(500).json({ message: 'Server error processing vote' });
    }
};

// @desc    Get voting results (Optional for admin or public view)
// @route   GET /api/votes/results
// @access  Public or Private depending on requirements
exports.getResults = async (req, res) => {
    try {
        // Find all candidates and sort by voteCount descending
        const results = await Candidate.find({}).sort({ voteCount: -1 });
        res.status(200).json(results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching results' });
    }
};
