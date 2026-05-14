import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onContactSalesClick?: () => void;
}

export function HeroSection({ onContactSalesClick }: HeroSectionProps) {
  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Main Content */}
      <div className="text-center max-w-4xl mx-auto mb-20">
        <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">
          <span className="text-white">Quality guaranteed,  </span>
          <span className="text-[#00d4ff]">support simplified.</span>
          <br />
        </h1>

        <p className="text-base md:text-lg text-[#7c8aaa] leading-relaxed mb-10 font-normal">
          Don't let a faulty product slow you down. Browse our latest promotions or quickly manage your warranty claims and replacements in one seamless dashboard.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center">
          <button
            onClick={onContactSalesClick}
            className="px-8 py-3 border-2 border-[#0088ff] text-white font-semibold rounded-full hover:bg-[#0088ff]/10 transition-all inline-block cursor-pointer"
          >
            Contact Sales
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="w-6 h-8 border-2 border-white rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
        </div>
        <span className="text-white text-sm font-medium">Scroll down</span>
        <ChevronDown className="w-5 h-5 text-white animate-bounce" />
      </div>
    </div>
  );
}
