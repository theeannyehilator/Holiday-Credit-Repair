import React, { useState } from 'react';
import { Lock, Gift } from 'lucide-react';

interface AccessScreenProps {
  onAccess: () => void;
}

const AccessScreen: React.FC<AccessScreenProps> = ({ onAccess }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().toUpperCase() === 'NEW ME') {
      onAccess();
    } else {
      setError('Incorrect access code. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-20">
      <div className="w-full max-w-md bg-green-900 border border-[#FFD700]/30 rounded-2xl shadow-2xl p-8 text-center animate-fade-in-up">
        {/* Lock Icon */}
        <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 bg-green-800 rounded-full flex items-center justify-center border-2 border-[#FFD700] shadow-[0_0_15px_rgba(255,215,0,0.3)]">
                <Lock className="w-8 h-8 text-[#FFD700]" />
            </div>
        </div>

        <h1 className="text-3xl font-bold text-white mb-2 font-serif">Silent Night</h1>
        <p className="text-green-200 mb-8 text-sm uppercase tracking-widest">Credit Solutions</p>
        
        <p className="text-green-100 mb-6">Enter your access code to unwrap your financial potential.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setError('');
              }}
              placeholder="Enter Access Code"
              className="w-full bg-green-950 border border-green-700 rounded-lg px-4 py-3 text-center text-white placeholder-green-600 focus:ring-2 focus:ring-[#FFD700] focus:border-transparent outline-none transition-all uppercase tracking-widest font-bold"
            />
            {error && <p className="text-red-400 text-xs mt-2 animate-pulse">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-[#008000] hover:bg-[#006400] text-white font-bold py-3 rounded-lg border border-[#FFD700]/30 shadow-lg transition-all flex items-center justify-center gap-2 group"
          >
            <Gift className="w-5 h-5 group-hover:rotate-12 transition-transform text-[#FFD700]" />
            Enter Site
          </button>
        </form>
      </div>
      
      <div className="mt-8 text-green-200/40 text-xs text-center">
          &copy; {new Date().getFullYear()} Silent Night Credit Solutions<br/>
          Protected Access Area
      </div>
    </div>
  );
};

export default AccessScreen;