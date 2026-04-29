import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import api from '../api/axios';
import { Trophy, Users, RefreshCw } from 'lucide-react';

const Results = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [totalVotes, setTotalVotes] = useState(0);

  const fetchResults = async () => {
    try {
      const res = await api.get('/votes/results');
      setData(res.data);
      
      const total = res.data.reduce((sum, candidate) => sum + candidate.voteCount, 0);
      setTotalVotes(total);
    } catch (error) {
      console.error('Failed to fetch results', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchResults();
    
    // Auto-refresh results every 15 seconds
    const interval = setInterval(() => {
      fetchResults();
    }, 15000);
    
    return () => clearInterval(interval);
  }, []);

  const handleManualRefresh = () => {
    setRefreshing(true);
    fetchResults();
  };

  // Modern color palette for chart bars
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const winner = data.length > 0 && data[0].voteCount > 0 ? data[0] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Live Results</h1>
          <p className="text-slate-500 mt-1 flex items-center gap-2">
            <Users className="h-4 w-4" /> 
            Total Votes Cast: <span className="font-semibold text-slate-900">{totalVotes}</span>
          </p>
        </div>
        
        <button 
          onClick={handleManualRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin text-primary-600' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Winner */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-xl shadow-primary-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <Trophy className="h-24 w-24" />
            </div>
            
            <h2 className="text-primary-100 font-medium mb-1">Current Leader</h2>
            {winner ? (
              <>
                <p className="text-3xl font-bold mb-1 truncate pr-8">{winner.name}</p>
                <p className="text-primary-200 font-medium">{winner.party}</p>
                <div className="mt-6 pt-6 border-t border-white/20">
                  <p className="text-4xl font-extrabold">{winner.voteCount}</p>
                  <p className="text-primary-200 text-sm">Votes Secured</p>
                </div>
              </>
            ) : (
              <div className="py-8 text-center">
                <p className="text-xl font-medium text-primary-100">Awaiting Votes</p>
              </div>
            )}
          </div>

          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-semibold text-slate-900 mb-4">Detailed Breakdown</h3>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
              {data.map((candidate, index) => {
                const percentage = totalVotes > 0 ? Math.round((candidate.voteCount / totalVotes) * 100) : 0;
                return (
                  <div key={candidate._id} className="relative">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">{candidate.name}</span>
                      <span className="text-slate-500 font-medium">{candidate.voteCount} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div 
                        className="bg-primary-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: colors[index % colors.length] 
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col h-[600px]">
          <h3 className="font-semibold text-slate-900 mb-6">Vote Distribution</h3>
          <div className="flex-1 w-full min-h-0">
            {totalVotes > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data}
                  margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    allowDecimals={false}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar 
                    dataKey="voteCount" 
                    name="Votes" 
                    radius={[6, 6, 0, 0]}
                    animationDuration={1500}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <BarChart3 className="h-16 w-16 mb-4 opacity-50" />
                <p className="text-lg">No votes have been cast yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
