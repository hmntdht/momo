import React from 'react'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col items-center justify-center p-6 font-sans overflow-hidden relative">
      {/* Background Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="text-center z-10 max-w-lg mx-auto space-y-8">
        
        {/* Main Error Code */}
        <div className="relative group">
          <h1 className="text-9xl font-black tracking-tighter select-none bg-clip-text text-red-500 animate-pulse">
            404
          </h1>
         
        </div>

        {/* Gen Z Copy */}
        <div className="space-y-3">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Ummm, this ain't it. 💀
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-medium max-w-sm mx-auto leading-relaxed">
            The page you're looking for ghosted us, went radio silent, or literally never existed. Massive skill issue tbh.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full sm:w-auto px-6 py-3 bg-white text-black font-semibold rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            Take me home
          </button>
          
          <button 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            Go back (secure the vibe)
          </button>
        </div>

        {/* Easter Egg / Footer Note */}
        <div className="pt-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-500">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            Error code: HTTP_404_NO_RIZZ
          </span>
        </div>

      </div>
    </div>
  )
}

export default NotFound