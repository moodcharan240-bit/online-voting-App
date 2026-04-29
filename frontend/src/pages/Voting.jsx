import { useState, useEffect, useContext } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { CheckCircle2, AlertCircle, Vote, ChevronRight } from 'lucide-react';

const Voting = () => {
  const { user, updateVoteStatus } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  
  // OTP States
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [devOtp, setDevOtp] = useState(null);

  useEffect(() => {
    // If not logged in, they shouldn't be here (handled by ProtectedRoute, but good for safety)
    if (!user) return;

    const fetchCandidates = async () => {
      try {
        const res = await api.get('/votes/results'); // We reuse results endpoint to get candidates
        setCandidates(res.data);
      } catch (err) {
        setError('Failed to load candidates. Please refresh.');
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, [user]);

  const requestOtp = async () => {
    if (!selectedCandidate) return;
    setSubmitting(true);
    setError('');
    
    try {
      const res = await api.post('/votes/request-otp');
      if (res.data.devOtp) {
        setDevOtp(res.data.devOtp);
      }
      setShowOtpModal(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to request OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = async () => {
    if (!selectedCandidate || !otp) return;
    
    setSubmitting(true);
    setOtpError('');
    
    try {
      const res = await api.post('/votes', { 
        candidateId: selectedCandidate,
        otp: otp
      });
      setSuccess(res.data.message);
      setShowOtpModal(false);
      updateVoteStatus(); // Update global context so UI locks instantly
      
      // Redirect to results after 3 seconds
      setTimeout(() => navigate('/results'), 3000);
    } catch (err) {
      setOtpError(err.response?.data?.message || 'Invalid OTP. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // If user is not logged in, redirect to login
  if (!user) return <Navigate to="/login" />;

  // If user has already voted, show success/locked state
  if (user.isVoted && !success) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <div className="glass-panel max-w-md w-full text-center p-10 rounded-2xl">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Vote Recorded</h2>
          <p className="text-slate-600 mb-8">You have already cast your vote in this election. Thank you for participating!</p>
          <button 
            onClick={() => navigate('/results')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            View Live Results <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Official Ballot</h1>
        <p className="mt-3 text-lg text-slate-600">Select your preferred candidate carefully. You can only vote once.</p>
      </div>

      {error && (
        <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-700">
          <AlertCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Error casting vote</h3>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      )}

      {success && (
        <div className="max-w-2xl mx-auto mb-8 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-700 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="h-6 w-6 flex-shrink-0" />
          <p className="font-medium">{success} Redirecting to results...</p>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map((candidate) => (
            <div 
              key={candidate._id}
              onClick={() => !submitting && !success && setSelectedCandidate(candidate._id)}
              className={`relative glass-panel rounded-2xl p-6 transition-all duration-200 ${
                !submitting && !success ? 'cursor-pointer hover:-translate-y-1 hover:shadow-2xl' : 'opacity-80'
              } ${
                selectedCandidate === candidate._id 
                  ? 'ring-2 ring-primary-500 bg-primary-50/50' 
                  : 'border border-slate-200'
              }`}
            >
              <div className="absolute top-6 right-6">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  selectedCandidate === candidate._id ? 'border-primary-500 bg-primary-500' : 'border-slate-300'
                }`}>
                  {selectedCandidate === candidate._id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
              </div>
              
              <div className="mt-2 mb-6">
                <h3 className="text-xl font-bold text-slate-900">{candidate.name}</h3>
                <span className="inline-block mt-2 px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-full">
                  {candidate.party}
                </span>
              </div>
              
              <p className="text-slate-600 text-sm line-clamp-3 mb-6">
                {candidate.description || 'A dedicated candidate running for office to bring positive change and progress.'}
              </p>
            </div>
          ))}
        </div>
      )}

      {candidates.length > 0 && !success && !showOtpModal && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={requestOtp}
            disabled={!selectedCandidate || submitting}
            className="flex items-center gap-2 px-10 py-4 bg-primary-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:bg-primary-700 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg"
          >
            {submitting ? 'Requesting Secure Token...' : 'Verify & Submit Vote'}
            {!submitting && <Vote className="h-5 w-5" />}
          </button>
        </div>
      )}

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95">
            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">2-Step Verification</h3>
              <p className="text-slate-500 mb-6">For your security, we have generated a 6-digit verification code. Please check your console/email to retrieve it.</p>
              
              {devOtp && (
                <div className="mb-6 p-4 bg-indigo-50 border border-indigo-200 rounded-xl text-indigo-800 text-center animate-in fade-in zoom-in duration-300">
                  <span className="block text-sm font-semibold mb-1 uppercase tracking-wider text-indigo-600">Demo Mode OTP</span>
                  <span className="text-3xl tracking-[0.2em] font-mono font-extrabold text-indigo-900">{devOtp}</span>
                </div>
              )}

              {otpError && (
                <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm font-medium">
                  {otpError}
                </div>
              )}

              <input
                type="text"
                maxLength="6"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full text-center text-3xl tracking-[0.5em] font-mono py-4 border-2 border-slate-200 rounded-xl focus:border-primary-500 focus:ring-0 mb-6"
              />

              <div className="flex gap-3">
                <button
                  onClick={() => setShowOtpModal(false)}
                  disabled={submitting}
                  className="flex-1 py-3 px-4 border border-slate-200 text-slate-600 rounded-xl font-medium hover:bg-slate-50 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleVote}
                  disabled={otp.length !== 6 || submitting}
                  className="flex-1 py-3 px-4 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30 disabled:opacity-50 disabled:shadow-none"
                >
                  {submitting ? 'Verifying...' : 'Confirm Vote'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Voting;
