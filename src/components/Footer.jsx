import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[#0A1F44] text-white pt-24 pb-12 mt-auto">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    <div className="space-y-8">
                        <span className="text-2xl font-bold tracking-tighter">
                            AZZAOUI<span className="font-light opacity-60">HOLDING</span>
                        </span>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Votre partenaire stratégique en solutions RH et intérim au Maroc. Excellence, intégrité et engagement au service de votre capital humain.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all group">
                                <Linkedin size={18} className="text-white/60 group-hover:text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all group">
                                <Twitter size={18} className="text-white/60 group-hover:text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all group">
                                <Facebook size={18} className="text-white/60 group-hover:text-white" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-8 uppercase tracking-widest text-xs">Nos Services</h4>
                        <ul className="space-y-4 text-slate-400 text-sm">
                            <li><Link to="/services" className="hover:text-white transition-colors">Intérim & Mise à disposition</Link></li>
                            <li><Link to="/services" className="hover:text-white transition-colors">Recrutement</Link></li>
                            <li><Link to="/services" className="hover:text-white transition-colors">Gestion de paie</Link></li>
                            <li><Link to="/services" className="hover:text-white transition-colors">Administration RH</Link></li>
                            <li><Link to="/services" className="hover:text-white transition-colors">Externalisation</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-8 uppercase tracking-widest text-xs">Liens Rapides</h4>
                        <ul className="space-y-4 text-slate-400 text-sm">
                            <li><Link to="/propos" className="hover:text-white transition-colors">À Propos</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contactez-nous</Link></li>
                            <li><Link to="/devis" className="hover:text-white transition-colors">Demander un devis</Link></li>
                            <li><Link to="/offres" className="hover:text-white transition-colors">Offres d'emploi</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-8 uppercase tracking-widest text-xs">Nous contacter</h4>
                        <ul className="space-y-6 text-slate-400 text-sm">
                            <li className="flex gap-4">
                                <MapPin size={18} className="text-blue-400 shrink-0" />
                                <span>Casablanca, Maroc</span>
                            </li>
                            <li className="flex gap-4">
                                <Phone size={18} className="text-blue-400 shrink-0" />
                                <span>+212 123 456 789</span>
                            </li>
                            <li className="flex gap-4">
                                <Mail size={18} className="text-blue-400 shrink-0" />
                                <span>contact@azzaouiholding.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs text-center md:text-left">
                    <p>© 2026 Azzaoui Holding. Tous droits réservés.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
                        <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
