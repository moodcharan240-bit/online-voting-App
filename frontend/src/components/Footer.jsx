import { Vote, ShieldCheck, BarChart3 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary-600 p-1.5 rounded-lg">
                <Vote className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-900 tracking-tight">VoteCast</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              A secure, transparent, and modern platform designed to bring elections into the digital age with absolute integrity.
            </p>
          </div>
          
          <div className="col-span-1">
            <h3 className="font-semibold text-slate-900 mb-4">Platform Features</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary-500" /> End-to-End Security</li>
              <li className="flex items-center gap-2"><Vote className="h-4 w-4 text-primary-500" /> 1-Person 1-Vote Guarantee</li>
              <li className="flex items-center gap-2"><BarChart3 className="h-4 w-4 text-primary-500" /> Live Real-time Results</li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="font-semibold text-slate-900 mb-4">Legal & Support</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Voter Support</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">© {new Date().getFullYear()} VoteCast Inc. All rights reserved.</p>
          <div className="text-slate-400 text-sm flex gap-4">
            <a href="#" className="hover:text-slate-600 transition-colors">Twitter</a>
            <a href="#" className="hover:text-slate-600 transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
