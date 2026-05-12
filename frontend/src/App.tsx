import React, { useState, useEffect } from 'react';
import { Shield, Phone, Activity, MapPin, AlertTriangle, User, CheckCircle, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [activeCall, setActiveCall] = useState(false);
  const [latency, setLatency] = useState(0);

  useEffect(() => {
    if (activeCall) {
      const interval = setInterval(() => {
        setLatency(Math.floor(Math.random() * 200) + 1200); // 1.2s - 1.4s
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [activeCall]);

  const handleVerify = () => {
    setTimeout(() => setIsVerified(true), 1500);
  };

  const startCall = () => {
    setActiveCall(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-900 to-slate-800">
      <header className="w-full max-w-4xl flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="p-3 glass-card bg-blue-500/20">
            <Shield className="text-blue-400" size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">CONCORDIA</h1>
            <div className="status-indicator">
              <div className="status-dot"></div>
              <span>Secured by EUDI Wallet</span>
            </div>
          </div>
        </div>
        <div className="p-2 glass-card flex items-center gap-4 px-4">
          <Wifi size={18} className="text-green-400" />
          <span className="text-sm font-medium">PL-WIFI-TRANSIT</span>
        </div>
      </header>

      <main className="w-full max-w-4xl">
        <AnimatePresence mode="wait">
          {!isVerified ? (
            <motion.div 
              key="verification"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card p-12 text-center flex flex-col items-center gap-8"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
                <User size={64} className="text-blue-400 relative" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Selective Disclosure</h2>
                <p className="text-slate-400 max-w-md">
                  Project Concordia requires identity verification for emergency services access. Your data remains encrypted and ephemeral.
                </p>
              </div>
              <button 
                onClick={handleVerify}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-900/40"
              >
                Verify with EUDI Wallet
              </button>
            </motion.div>
          ) : !activeCall ? (
            <motion.div 
              key="aac-grid"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aac-grid"
            >
              <div onClick={startCall} className="glass-card aac-button border-red-500/30 text-red-400">
                <AlertTriangle />
                <span>Police</span>
              </div>
              <div onClick={startCall} className="glass-card aac-button border-blue-500/30 text-blue-400">
                <Activity />
                <span>Medical</span>
              </div>
              <div onClick={startCall} className="glass-card aac-button border-yellow-500/30 text-yellow-400">
                <MapPin />
                <span>Transit</span>
              </div>
              <div onClick={startCall} className="glass-card aac-button border-purple-500/30 text-purple-400">
                <Phone />
                <span>Information</span>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="active-call"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8 flex flex-col gap-8"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-red-500/20 rounded-full animate-pulse">
                    <Activity className="text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-red-500">Active Relay: 112 Poland</h3>
                    <p className="text-slate-400">Connected to Warsaw Dispatcher</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Total Latency</p>
                  <p className={`text-2xl font-mono font-bold ${latency < 1800 ? 'text-green-400' : 'text-yellow-400'}`}>
                    {latency}ms
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/50 rounded-2xl p-6 border border-white/5 font-mono text-sm space-y-4">
                <div className="flex gap-3">
                  <span className="text-slate-600">[DISPATCHER]:</span>
                  <span className="text-white italic">"Numer alarmowy 112, w czym mogę pomóc?"</span>
                </div>
                <div className="flex gap-3 text-blue-400">
                  <span className="text-slate-600">[CONCORDIA]:</span>
                  <span>"Emergencias 112, ¿en qué puedo ayudarle?"</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold transition-all border border-white/5">
                  Type Message
                </button>
                <button 
                  onClick={() => setActiveCall(false)}
                  className="px-8 py-4 bg-red-600/20 hover:bg-red-600/30 text-red-500 rounded-xl font-bold transition-all border border-red-500/20"
                >
                  End Call
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-auto pt-12 text-slate-500 text-sm">
        Project Concordia • EU Academia Hackathon • Day of Europe 2026
      </footer>
    </div>
  );
};

export default App;
