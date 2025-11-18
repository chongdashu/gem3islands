import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#050505] text-white p-8 relative overflow-hidden font-sans selection:bg-emerald-500/30">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[20%] w-[60%] h-[60%] bg-emerald-900/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal-900/10 rounded-full blur-[150px]" />
      </div>

      <div className="z-10 flex flex-col items-center text-center max-w-3xl">
        
        {/* Badge */}
        <div className="mb-8 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-medium text-zinc-400 uppercase tracking-widest hover:bg-white/10 transition-colors">
          Interactive WebGL Experience
        </div>

        {/* Hero Title */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 text-white drop-shadow-2xl">
          VOXEL<span className="text-emerald-400">INFINITE</span>
        </h1>
        
        {/* Description */}
        <p className="text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed max-w-xl mx-auto">
          Procedural floating islands in your browser. <br/>
          <span className="text-zinc-500">No downloads. No loading screens. Just pure 3D.</span>
        </p>

        {/* CTA Button */}
        <a 
          href="/island.html" 
          className="group relative px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:shadow-[0_0_60px_rgba(16,185,129,0.5)]"
        >
          <span className="relative z-10 flex items-center gap-2">
            Launch Experience
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </a>

        {/* Divider */}
        <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent my-20" />

        {/* Social & Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          
          {/* YouTube */}
          <a 
            href="https://www.youtube.com/@AIOriented" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-red-500/50 hover:bg-zinc-900 transition-all duration-300 group"
          >
            <div className="text-zinc-400 group-hover:text-red-500 transition-colors mb-3">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
            <span className="font-bold text-zinc-200">YouTube</span>
            <span className="text-xs text-zinc-500 mt-1 group-hover:text-zinc-400">@AIOriented</span>
          </a>

          {/* Twitter */}
          <a 
            href="https://www.x.com/chongdashu" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-white/50 hover:bg-zinc-900 transition-all duration-300 group"
          >
            <div className="text-zinc-400 group-hover:text-white transition-colors mb-3">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </div>
            <span className="font-bold text-zinc-200">X / Twitter</span>
            <span className="text-xs text-zinc-500 mt-1 group-hover:text-zinc-400">@chongdashu</span>
          </a>

          {/* Builderpack */}
          <a 
            href="https://builderpack.ai/?utm_source=gem3islands" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-900 transition-all duration-300 group"
          >
            <div className="text-zinc-400 group-hover:text-emerald-500 transition-colors mb-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-zinc-200">Builderpack.ai</span>
            <span className="text-xs text-zinc-500 mt-1 group-hover:text-zinc-400">Build AI Apps</span>
          </a>

        </div>

        <footer className="mt-24 flex flex-col items-center gap-4 text-center">
          <div className="text-xs font-mono text-zinc-600 uppercase tracking-widest">
            Built with Next.js 14 + Three.js
          </div>
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <span>Made with</span>
            <a href="https://warp.dev" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors border-b border-zinc-700 hover:border-white pb-0.5">Warp Code</a>
            <span>&</span>
            <span className="text-zinc-400">Gemini 3.0 Pro</span>
          </div>
        </footer>

      </div>
    </main>
  );
}