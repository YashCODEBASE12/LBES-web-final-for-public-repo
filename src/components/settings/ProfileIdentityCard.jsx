import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, ShieldCheck, CheckCircle2, Edit2 } from 'lucide-react';
import { useProfile } from '../../contexts/ProfileContext';
import { supabase } from '../../lib/supabase';

const CircularStat = ({ label, value, color, delay }) => {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex items-center justify-center">
        <svg className="w-16 h-16 transform -rotate-90">
          <circle
            cx="32"
            cy="32"
            r={radius}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-white/5"
          />
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, delay, ease: "easeOut" }}
            cx="32"
            cy="32"
            r={radius}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={circumference}
            className={color}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-white">{value}</span>
        </div>
      </div>
      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">{label}</span>
    </div>
  );
};

const ProfileIdentityCard = () => {
  const { profile, saveProfile } = useProfile();
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(profile?.name || 'Trader');
  const fileInputRef = useRef(null);

  const handleNameSave = () => {
    saveProfile({ name: tempName });
    setIsEditingName(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleNameSave();
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image must be less than 2MB");
        return;
      }
      
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${profile?.id || 'default'}/${fileName}`;
      
      setIsEditingName(true); // temporary hack to show loading state if needed, or add a real loading state

      try {
        // Delete old image if exists
        if (profile?.avatar) {
          const oldPath = profile.avatar.split('/avatars/')[1];
          if (oldPath) {
            await supabase.storage.from('avatars').remove([oldPath]);
          }
        }

        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, file);
        
        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
        
        await saveProfile({ avatar: data.publicUrl });
      } catch (error) {
        console.error('Error uploading avatar:', error);
      } finally {
        setIsEditingName(false);
      }
    }
  };

  const displayName = profile?.name || 'Trader';
  const displayHandle = displayName.toLowerCase().replace(/\s+/g, '') || 'trader';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="relative w-full rounded-3xl bg-[#0C1118]/80 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden mb-8"
    >
      {/* Soft Glow Background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-blue-500/5 opacity-50" />
      
      <div className="relative z-10 p-8 flex flex-col lg:flex-row gap-10 items-center lg:items-stretch">
        
        {/* Left: Profile Photo Upload */}
        <div 
          className="flex-shrink-0 relative group cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange}
          />
          <div className="w-32 h-32 rounded-full border-2 border-dashed border-white/20 flex flex-col items-center justify-center bg-[#05060B] text-slate-400 group-hover:border-emerald-500/50 group-hover:text-emerald-400 transition-colors relative z-10 overflow-hidden">
            {profile?.avatar ? (
              <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <>
                <Upload className="w-6 h-6 mb-2 group-hover:-translate-y-1 transition-transform" />
                <span className="text-xs font-medium">Upload</span>
              </>
            )}
            
            {/* Animated Ring on Hover */}
            <motion.div 
              className="absolute inset-0 rounded-full border-2 border-emerald-500 opacity-0 group-hover:opacity-100 pointer-events-none"
              initial={false}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
          {/* Status Badge */}
          <div className="absolute bottom-0 right-0 z-20 bg-[#0C1118] rounded-full p-1 border border-white/10">
            <ShieldCheck className="w-6 h-6 text-emerald-500" />
          </div>
        </div>

        {/* Center: Identity Details */}
        <div className="flex-1 flex flex-col justify-center text-center lg:text-left border-b lg:border-b-0 lg:border-r border-white/5 pb-8 lg:pb-0 lg:pr-10">
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-2">
            {isEditingName ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  autoFocus
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-2xl font-bold text-white tracking-tight focus:outline-none focus:border-emerald-500/50 w-full max-w-[200px]"
                />
                <button 
                  onClick={handleNameSave}
                  className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Save
                </button>
                <button 
                  onClick={() => {
                    setTempName(profile?.name || 'Trader');
                    setIsEditingName(false);
                  }}
                  className="px-3 py-1 bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-semibold rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <h2 className="text-3xl font-bold text-white tracking-tight flex items-center gap-2 group cursor-pointer" onClick={() => setIsEditingName(true)}>
                {displayName}
                <Edit2 className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-emerald-400" />
              </h2>
            )}
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-emerald-400 font-mono text-sm mb-6">@{displayHandle}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 uppercase tracking-wider mb-1">Plan</span>
              <span className="text-sm font-semibold text-white">Pro OS</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 uppercase tracking-wider mb-1">Member Since</span>
              <span className="text-sm font-semibold text-white">2026</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 uppercase tracking-wider mb-1">Trader Type</span>
              <span className="text-sm font-semibold text-white">Funded</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 uppercase tracking-wider mb-1">Capital</span>
              <span className="text-sm font-semibold text-emerald-400">$10,000</span>
            </div>
          </div>
          
          {/* Profile Completion */}
          <div className="mt-6 w-full max-w-md mx-auto lg:mx-0">
            <div className="flex justify-between text-xs font-medium mb-2">
              <span className="text-slate-400">Profile Completion</span>
              <span className="text-emerald-400">85%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "85%" }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Right: Quick Stats */}
        <div className="flex-shrink-0 flex items-center justify-center gap-6 sm:gap-8 px-4">
          <CircularStat label="Execution" value={92} color="text-emerald-500" delay={0.2} />
          <CircularStat label="Risk" value={88} color="text-blue-500" delay={0.4} />
          <CircularStat label="Discipline" value={95} color="text-purple-500" delay={0.6} />
          <CircularStat label="Confidence" value={81} color="text-cyan-500" delay={0.8} />
        </div>

      </div>
    </motion.div>
  );
};

export default ProfileIdentityCard;
