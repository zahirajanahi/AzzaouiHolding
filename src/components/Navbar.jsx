import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center group">
          <span className="text-2xl font-bold tracking-tighter text-primary">
            AZZAOUI<span className="font-light opacity-80">HOLDING</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <Link to="/" className="text-sm font-semibold hover:text-accent transition-colors">Accueil</Link>
          <a href="/#filiales" className="text-sm font-semibold hover:text-accent transition-colors">Filiales</a>
          <button className="btn-primary !py-2.5 !px-6 !text-sm">
            Contactez-nous
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-border py-8 flex flex-col items-center gap-6 animate-fade-up shadow-xl">
          <Link to="/" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Accueil</Link>
          <a href="/#filiales" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Filiales</a>
          <button className="btn-primary w-[80%]">
            Contactez-nous
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
