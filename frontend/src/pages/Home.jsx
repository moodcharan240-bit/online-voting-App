import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, Globe2 } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-white z-0"></div>
        <div className="absolute top-0 -right-40 w-[600px] h-[600px] bg-primary-200/40 rounded-full mix-blend-multiply filter blur-3xl z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20 pb-28 sm:pt-32 sm:pb-40">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary-100 text-primary-700 font-medium text-sm mb-6 border border-primary-200">
              Now Open: The 2026 General Elections
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8">
              Your Voice Matters. <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500">
                Shape the Future.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
              Experience the next generation of democratic participation. Secure, transparent, and accessible from anywhere. Cast your vote today and watch the results unfold in real-time.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/vote" className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold shadow-lg hover:bg-primary-700 hover:shadow-xl hover:-translate-y-1 transition-all">
                Enter Voting Booth <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/results" className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold shadow-sm hover:bg-slate-50 hover:shadow-md transition-all">
                View Live Results
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why VoteCast is the Standard</h2>
            <p className="mt-4 text-slate-500 max-w-2xl mx-auto">We've rebuilt the voting experience from the ground up to ensure absolute trust and unprecedented ease of use.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Bank-Grade Security</h3>
              <p className="text-slate-500 leading-relaxed">Our advanced cryptographic architecture ensures your identity is verified while keeping your vote completely anonymous and immutable.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Instant Results</h3>
              <p className="text-slate-500 leading-relaxed">Gone are the days of manual counting. Our sophisticated backend processes votes instantly, giving you a live view of the election race.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Globe2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Vote Anywhere</h3>
              <p className="text-slate-500 leading-relaxed">Whether you are at home or traveling the world, our responsive platform lets you fulfill your civic duty from any connected device.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
