import React from 'react';
import { Sun, Menu, Bell } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const Header = () => {
  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-[var(--color-primary-600)]' : 'text-slate-500 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-sm no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-[var(--color-primary-500)] p-2 rounded-lg text-white">
              <Sun size={24} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-xl tracking-tight text-[var(--color-text-main)]">
              Solar<span className="text-[var(--color-primary-600)]">Insight</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={navLinkClass}>Assessment</NavLink>
            <NavLink to="/history" className={navLinkClass}>History</NavLink>
            <NavLink to="/about" className={navLinkClass}>About Us</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-50">
              <Bell size={20} />
            </button>
            <div className="h-8 w-8 rounded-full bg-[var(--color-secondary-100)] border border-[var(--color-secondary-200)] flex items-center justify-center text-[var(--color-secondary-700)] font-semibold shadow-sm">
              JS
            </div>
            <button className="md:hidden p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-50">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
