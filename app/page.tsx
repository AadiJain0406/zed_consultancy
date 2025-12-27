export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* 1. TOP NAV */}
      <nav className="sticky top-0 z-[100] bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-blue-900">
          ZED<span className="text-blue-600">CONSULTANCY</span>
        </div>
        <a href="https://wa.me/919826903030" className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
          Book Consultation
        </a>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="px-6 py-24 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8">
          Expert Advice for <br/>
          <span className="text-blue-600 italic">Modern Business.</span>
        </h1>
        <p className="text-xl text-slate-500 leading-relaxed mb-10 font-medium">
          We help entrepreneurs and businesses scale through strategic planning, 
          financial clarity, and best-in-class operational systems.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="bg-slate-50 px-8 py-4 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-3xl font-black text-blue-600 leading-none">100+</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Clients Served</p>
          </div>
          <div className="bg-slate-50 px-8 py-4 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-3xl font-black text-blue-600 leading-none">15+</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Years Experience</p>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION (FIXED ICONS) */}
      <section className="px-6 py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Strategy */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="text-4xl mb-6">📈</div>
            <h3 className="text-xl font-bold mb-4">Strategic Planning</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Long-term roadmaps to help your business navigate complex markets.</p>
          </div>

          {/* Finance */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="text-4xl mb-6">🏦</div>
            <h3 className="text-xl font-bold mb-4">Financial Growth</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Optimizing your cash flow and investment strategies for maximum ROI.</p>
          </div>

          {/* Expansion */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="text-4xl mb-6">🌎</div>
            <h3 className="text-xl font-bold mb-4">Market Expansion</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Helping you find and win new customers in untapped industries.</p>
          </div>

        </div>
      </section>

      {/* 4. FOOTER */}
      <footer className="px-6 py-12 border-t border-slate-100 text-center text-slate-400 text-sm font-medium">
        © 2025 Zed Consultancy. Built for Best-In-Class Results.
      </footer>

    </div>
  );
}