import { Code2, Users, Rocket, BookOpen } from 'lucide-react';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-sm border-b border-white/5">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <Code2 className="w-8 h-8 text-white group-hover:text-orange-500 transition-colors duration-300" />
          <span className="text-xl font-bold text-white group-hover:text-orange-500 transition-colors duration-300">
            DevSource
          </span>
        </div>

        {/* Navigation Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#about"
            className="text-white hover:text-orange-500 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.8)] flex items-center gap-2"
          >
            <Users className="w-4 h-4" />
            <span>Community</span>
          </a>
          <a
            href="#projects"
            className="text-white hover:text-orange-500 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.8)] flex items-center gap-2"
          >
            <Rocket className="w-4 h-4" />
            <span>Projects</span>
          </a>
          <a
            href="#learn"
            className="text-white hover:text-orange-500 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.8)] flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Learn</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white hover:text-orange-500 transition-colors">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>
    </header>
  );
}
