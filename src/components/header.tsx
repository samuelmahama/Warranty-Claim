export function Header() {
  return (
    <header className="relative z-10 flex items-center justify-between px-8 py-6">
      {/* Logo - Atomic orbit style */}
      <div className="w-10 h-10 flex items-center justify-center">
        <svg 
          viewBox="0 0 40 40" 
          fill="none" 
          stroke="white" 
          strokeWidth="2"
          className="w-full h-full"
        >
          {/* Nucleus */}
          <circle cx="20" cy="20" r="3" fill="white" />
          {/* Orbital paths */}
          <ellipse cx="20" cy="20" rx="12" ry="8" />
          <ellipse cx="20" cy="20" rx="8" ry="12" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="10" ry="10" transform="rotate(120 20 20)" />
        </svg>
      </div>

      {/* Navigation */}
      {/* <nav className="hidden md:flex items-center gap-8">
        <a href="#overview" className="text-white text-sm font-medium hover:text-[#0088ff] transition-colors">
          Overview
        </a>
        <a href="#features" className="text-white text-sm font-medium hover:text-[#0088ff] transition-colors">
          Features
        </a>
        <a href="#pricing" className="text-white text-sm font-medium hover:text-[#0088ff] transition-colors">
          Pricing
        </a>
        <a href="#about" className="text-white text-sm font-medium hover:text-[#0088ff] transition-colors">
          About
        </a>
      </nav> */}

      {/* Sign In Button */}
      <button className="px-6 py-2 bg-white text-[#0a0e27] font-semibold rounded-full hover:bg-opacity-90 transition-all">
        Sign In
      </button>
    </header>
  );
}
