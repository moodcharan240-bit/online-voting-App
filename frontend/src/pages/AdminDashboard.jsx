import { useState, useEffect, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { Users, Plus, Trash2, AlertTriangle } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // New Candidate State
  const [name, setName] = useState('');
  const [party, setParty] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Reset State
  const [resetting, setResetting] = useState(false);

  const fetchCandidates = async () => {
    try {
      const res = await api.get('/votes/results');
      setCandidates(res.data);
    } catch (error) {
      console.error('Failed to load candidates', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.isAdmin) {
      fetchCandidates();
    }
  }, [user]);

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/admin/candidates', { name, party, description });
      setName('');
      setParty('');
      setDescription('');
      fetchCandidates();
    } catch (error) {
      alert('Failed to add candidate');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCandidate = async (id) => {
    if (!window.confirm('Are you sure you want to delete this candidate?')) return;
    try {
      await api.delete(`/admin/candidates/${id}`);
      fetchCandidates();
    } catch (error) {
      alert('Failed to delete candidate');
    }
  };

  const handleResetElection = async () => {
    if (!window.confirm('WARNING: This will permanently delete ALL votes and reset the election. Proceed?')) return;
    if (!window.confirm('Are you absolutely sure? This action cannot be undone.')) return;
    
    setResetting(true);
    try {
      await api.post('/admin/reset');
      alert('Election successfully reset.');
      fetchCandidates();
    } catch (error) {
      alert('Failed to reset election');
    } finally {
      setResetting(false);
    }
  };

  // Protection
  if (!user) return <Navigate to="/login" />;
  if (!user.isAdmin) return <Navigate to="/" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage candidates and election controls</p>
        </div>
        <button
          onClick={handleResetElection}
          disabled={resetting}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50"
        >
          <AlertTriangle className="h-4 w-4" />
          {resetting ? 'Resetting...' : 'Factory Reset Election'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Add Candidate Form */}
        <div className="lg:col-span-1">
          <div className="glass-panel p-6 rounded-2xl">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary-600" /> Add Candidate
            </h2>
            <form onSubmit={handleAddCandidate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Party Affiliation</label>
                <input
                  type="text"
                  required
                  value={party}
                  onChange={(e) => setParty(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description (Optional)</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
              >
                {submitting ? 'Adding...' : 'Add Candidate'}
              </button>
            </form>
          </div>
        </div>

        {/* Candidate List */}
        <div className="lg:col-span-2">
          <div className="glass-panel p-6 rounded-2xl">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Users className="h-5 w-5 text-primary-600" /> Active Candidates
            </h2>
            
            {loading ? (
              <div className="animate-pulse flex space-x-4">
                <div className="flex-1 space-y-4 py-1">
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded"></div>
                </div>
              </div>
            ) : candidates.length === 0 ? (
              <p className="text-slate-500 text-center py-8">No candidates registered yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-slate-700 uppercase text-xs border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3">Candidate</th>
                      <th className="px-4 py-3">Party</th>
                      <th className="px-4 py-3">Votes</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {candidates.map((candidate) => (
                      <tr key={candidate._id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-900">{candidate.name}</td>
                        <td className="px-4 py-3">
                          <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">{candidate.party}</span>
                        </td>
                        <td className="px-4 py-3 font-bold">{candidate.voteCount}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => handleDeleteCandidate(candidate._id)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
