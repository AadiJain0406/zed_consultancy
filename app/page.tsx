"use client";

import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail, Phone, MessageSquare, Shield, TrendingUp, MapPin, Award, FileText, Fingerprint, Umbrella, ClipboardCheck, Printer, Copy, FileStack, Zap, Star, History, Users, Search } from 'lucide-react';

export default function Home() {
  const [text, setText] = useState("");
  const fullNames = "Nitesh Jain & Ritu Jain";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullNames.slice(0, i));
      i++;
      if (i > fullNames.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const typewriterFont = { fontFamily: '"American Typewriter", "Courier New", Courier, monospace' };

  return (
    <div 
      style={typewriterFont} 
      className="min-h-screen bg-[#D1CDC2] text-[#1A1A1A] py-6 md:py-12 px-2 selection:bg-[#5E1A1A] selection:text-white antialiased overflow-x-hidden"
    >
      {/* 1. FLOATING STATUS BADGE */}
      <div className="fixed top-8 right-8 z-[300] hidden lg:flex items-center gap-3 bg-white border-2 border-black p-3 shadow-[4px_4px_0px_#1A1A1A] animate-in slide-in-from-right duration-1000">
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Bureau Status: Active</span>
      </div>

      <div className="max-w-7xl mx-auto bg-[#F5F2E9] shadow-[0_40px_100px_rgba(0,0,0,0.2)] border-2 border-black min-h-screen relative overflow-hidden animate-in fade-in duration-1000">
        
        {/* SUBTLE GRAIN OVERLAY */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-50 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>

        {/* HEADER SECTION */}
        <header className="border-b-4 border-black mx-4 md:mx-10 pt-20 pb-12 text-center relative animate-in slide-in-from-top duration-1000">
          <div className="inline-flex items-center gap-4 border-2 border-black px-8 py-2 mb-8 bg-white shadow-[6px_6px_0px_#1A1A1A] hover:translate-y-[-2px] transition-transform cursor-default">
            <Search size={16} />
            <p className="text-[11px] font-black uppercase tracking-[0.5em]">The Strategic Services Ledger • Vol. 18</p>
          </div>
          <h1 className="text-6xl md:text-[130px] font-black tracking-tighter uppercase leading-none mb-4 hover:scale-[1.01] transition-transform duration-700">
            ZED <span className="font-light italic lowercase text-[#5E1A1A]">Consultancy</span>
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-4 mt-10 text-[11px] font-black uppercase tracking-[0.4em] border-y-2 border-black/10 py-6">
             <span className="flex items-center gap-2 underline decoration-[#5E1A1A]">Est. 2007</span>
             <span className="bg-black text-white px-3 py-1 uppercase tracking-widest">Khandwa Bureau</span>
             <span className="opacity-40 italic">Ref: 2025/Archive</span>
          </div>
        </header>

        {/* MAIN EDITORIAL BODY */}
        <main className="mx-4 md:mx-10 grid lg:grid-cols-12 gap-0 border-b-2 border-black">
          
          {/* COLUMN 1: LEFT SIDEBAR (AUTHORITY) */}
          <div className="lg:col-span-3 border-r-2 border-black p-8 bg-[#EBE8DF]/30 space-y-12 animate-in slide-in-from-left duration-1000 delay-200">
            <div className="space-y-6">
               <h3 className="text-xs font-black uppercase tracking-widest border-b-2 border-black pb-2">Bureau Stats</h3>
               <div className="space-y-6">
                  <StatItem label="Years Active" val="18+" />
                  <StatItem label="Success Rate" val="99.9%" />
                  <StatItem label="Local Trust" val="Infinite" />
               </div>
            </div>
            <div className="bg-[#1A1A1A] text-white p-6 shadow-[8px_8px_0px_#5E1A1A] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all cursor-default">
               <h4 className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-50 underline underline-offset-4">Dispatch Notes</h4>
               <ul className="text-[11px] space-y-3 font-bold italic leading-tight">
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-white rounded-full"></div> EPF Laws Updated</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-white rounded-full"></div> Bajaj Allianz Active</li>
               </ul>
            </div>
          </div>

          {/* COLUMN 2: PRIMARY BRIEFING (CENTER) */}
          <div className="lg:col-span-5 border-r-0 lg:border-r-2 border-black p-10 md:p-14 bg-white space-y-10 animate-in fade-in duration-1000 delay-400">
            <h2 className="text-5xl md:text-7xl font-black leading-[0.85] uppercase tracking-tighter decoration-[#5E1A1A] underline underline-offset-8 decoration-8">
              Document <br /> Mastery <br /> Defined.
            </h2>
            <p className="text-xl italic opacity-90 leading-relaxed text-justify first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:text-[#5E1A1A]">
              We bridge the gap between bureaucratic complexity and financial peace of mind. Our firm provides specialized consultancy in EPF, Insurance, and Identity Management.
            </p>
            <div className="pt-4">
              <a href="https://wa.me/919826903030" className="flex items-center justify-between bg-[#1A1A1A] text-white px-8 py-5 font-black uppercase text-sm tracking-[0.2em] hover:bg-[#5E1A1A] transition-all hover:translate-y-[-4px] shadow-[8px_8px_0px_#D1CDC2] group">
                Open Dispatch <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </div>

          {/* COLUMN 3: PARTNER PORTRAIT (RIGHT) */}
          <div className="lg:col-span-4 p-10 bg-white flex flex-col items-center justify-center relative group animate-in slide-in-from-right duration-1000 delay-200">
             <div className="relative w-full text-center">
                <div className="relative border-4 border-black bg-white p-2 shadow-2xl transition-all duration-700 hover:rotate-[-2deg] group">
                  <div className="absolute top-4 right-4 bg-[#5E1A1A] text-white px-3 py-1 text-[10px] font-black uppercase -rotate-12 border-2 border-white z-10 animate-pulse">Certified</div>
                  <img 
                    src="/founders.jpg" 
                    alt="Founders" 
                    className="w-full aspect-[4/5] object-cover grayscale brightness-95 group-hover:grayscale-0 transition-all duration-1000"
                    onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=800"; }}
                  />
                </div>
                <div className="mt-8 bg-black text-white py-2 px-6 inline-block shadow-[6px_6px_0px_#5E1A1A]">
                  <p className="text-3xl font-black uppercase tracking-tighter">
                    {text}<span className="animate-pulse">_</span>
                  </p>
                </div>
                <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mt-6 italic">Principal Bureau Partners</p>
             </div>
          </div>
        </main>

        {/* SERVICE GRID */}
        <section className="mx-4 md:mx-10 border-b-2 border-black grid md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-black bg-white animate-in slide-in-from-bottom duration-1000 delay-500">
          <ServiceTile icon={<FileText />} title="EPF Bureau" desc="Withdrawals & Claim settlements." />
          <ServiceTile icon={<Fingerprint />} title="UAN Hub" desc="Identity & Access help." />
          <ServiceTile icon={<Umbrella />} title="Insurance" desc="Bajaj Allianz underwriting." />
          <ServiceTile icon={<ClipboardCheck />} title="KYC Desk" desc="Compliance & Challan help." />
        </section>

        {/* UTILITY BAR */}
        <section className="mx-4 md:mx-10 border-b-2 border-black bg-[#EBE8DF]/50 py-10 px-10 grid md:grid-cols-3 gap-6 animate-in fade-in duration-1000 delay-700">
            <UtilityCard icon={<FileStack />} title="Govt. Forms" desc="Full Inventory" />
            <UtilityCard icon={<Copy />} title="Xerox Bureau" desc="High-Speed Reproduction" />
            <UtilityCard icon={<Printer />} title="Digital Printing" desc="Color & BW Dispatch" />
        </section>

        {/* FOOTER: CONTACT REGISTRY */}
        <footer className="mx-4 md:mx-10 py-16 grid md:grid-cols-3 gap-12 bg-white items-center text-center animate-in slide-in-from-bottom duration-1000 delay-800">
          <div className="space-y-2 opacity-60 hover:opacity-100 transition-opacity">
            <p className="text-[10px] font-black uppercase tracking-widest">Email Inquiry</p>
            <p className="font-black text-sm uppercase">nit_jain@yahoo.com</p>
          </div>
          
          <div className="bg-white border-4 border-black py-10 shadow-[12px_12px_0px_#1A1A1A] hover:translate-y-[-4px] transition-all cursor-pointer group">
            <Phone className="mx-auto mb-4 text-[#5E1A1A] group-hover:rotate-12 transition-transform" size={28} />
            <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2 text-[#5E1A1A]">Official Priority Line</p>
            <p className="text-4xl font-black tracking-tighter">+91 982690 3030</p>
          </div>

          <div className="space-y-2 opacity-60 hover:opacity-100 transition-opacity">
            <p className="text-[10px] font-black uppercase tracking-widest">Bureau Location</p>
            <p className="font-black text-sm uppercase">Khandwa, MP, India</p>
          </div>
        </footer>

        <div className="py-6 text-center text-[9px] font-black uppercase tracking-[2em] opacity-20 bg-white">
          ZED CONSULTANCY GROUP • ESTD. 2007
        </div>
      </div>

      {/* WHATSAPP FLOAT */}
      <a href="https://wa.me/919826903030" className="fixed bottom-10 right-10 bg-[#25D366] text-white p-6 rounded-none shadow-[8px_8px_0px_#000] z-[400] border-2 border-white hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all">
        <MessageSquare fill="white" size={32} />
      </a>
    </div>
  );
}

// BALANCED SUB-COMPONENTS
function StatItem({ label, val }: { label: string, val: string }) {
  return (
    <div className="flex flex-col border-b border-black/10 pb-4 hover:border-black transition-colors">
       <span className="text-[10px] uppercase font-black opacity-40 mb-1">{label}</span>
       <span className="text-2xl font-black tracking-tighter">{val}</span>
    </div>
  );
}

function ServiceTile({ icon, title, desc }: { icon: React.ReactElement, title: string, desc: string }) {
  return (
    <div className="p-10 hover:bg-[#1A1A1A] hover:text-white transition-all duration-500 group cursor-pointer relative overflow-hidden">
      <div className="mb-4 text-[#5E1A1A] group-hover:text-white/20 transition-all duration-500 group-hover:scale-[2] group-hover:translate-x-10">
        {React.cloneElement(icon, { size: 32 })}
      </div>
      <div className="relative z-10">
        <h4 className="text-xl font-black uppercase tracking-tighter mb-1">{title}</h4>
        <p className="text-[11px] italic opacity-60 group-hover:opacity-100">{desc}</p>
      </div>
    </div>
  );
}

function UtilityCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex items-center gap-4 bg-white border-2 border-black p-4 hover:shadow-[6px_6px_0px_#1A1A1A] hover:translate-y-[-2px] transition-all cursor-default">
       <div className="bg-black text-white p-2">{icon}</div>
       <div>
         <h4 className="text-[11px] font-black uppercase tracking-widest">{title}</h4>
         <p className="text-[9px] italic opacity-50">{desc}</p>
       </div>
    </div>
  );
}