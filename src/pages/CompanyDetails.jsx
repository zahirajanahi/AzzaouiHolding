import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { companies } from '../data/companies';
import { Mail, Phone, MapPin, ChevronLeft, CheckCircle2, ArrowRight } from 'lucide-react';

const CompanyDetails = () => {
    const { id } = useParams();
    const company = companies.find((c) => c.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!company) {
        return (
            <div className="min-h-screen flex items-center justify-center text-center p-6">
                <div>
                    <h1 className="text-4xl font-bold text-navy mb-4">Filiale non trouvée</h1>
                    <p className="text-slate-600 mb-8">La page que vous recherchez n'existe pas.</p>
                    <Link to="/" className="btn-primary">Retour à l'accueil</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-32">
            <div className="container">
                {/* Breadcrumb / Back Navigation */}
                <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-navy transition-colors mb-12 group animate-fade-left">
                    <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span>Retour à l'accueil</span>
                </Link>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Content Area */}
                    <div className="animate-fade-left" style={{ animationDelay: '0.1s' }}>
                        <span className="text-blue-500 font-semibold tracking-wider uppercase text-sm mb-4 block animate-fade-in">
                            Nos Filiales
                        </span>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-navy mb-8 leading-tight animate-fade-up" style={{ animationDelay: '0.2s' }}>
                            {company.name}
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed italic border-l-4 border-blue-500 pl-6 opacity-0 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                            {company.tagline}
                        </p>
                        <div className="space-y-6 text-slate-600 text-lg whitespace-pre-line mb-12 opacity-0 animate-fade-up" style={{ animationDelay: '0.4s' }}>
                            {company.fullDescription}
                        </div>

                        {/* Services List */}
                        <div className="bg-slate-50 p-10 rounded-[2rem] border border-slate-100 opacity-0 animate-fade-up" style={{ animationDelay: '0.5s' }}>
                            <h2 className="text-2xl font-bold text-navy mb-8">Nos Services Spécialisés</h2>
                            <div className="grid gap-4">
                                {company.services.map((service, idx) => (
                                    <div key={idx} className="flex items-center gap-4 text-slate-700 animate-fade-in" style={{ animationDelay: `${0.6 + idx * 0.1}s` }}>
                                        <CheckCircle2 size={24} className="text-blue-500 shrink-0" />
                                        <span>{service}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Visual Area */}
                    <div className="space-y-12 animate-fade-right" style={{ animationDelay: '0.3s' }}>
                        <div className="relative">
                            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                                <img
                                    src={company.image}
                                    alt={company.name}
                                    className="w-full h-full object-cover animate-scale"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/10 rounded-full -z-10 animate-float" />
                        </div>

                        {/* Contact Card */}
                        <div className="bg-navy text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden opacity-0 animate-fade-up" style={{ animationDelay: '0.6s' }}>
                            <div className="absolute top-0 right-0 p-8 opacity-10 animate-fade-in" style={{ animationDelay: '0.8s' }}>
                                <Mail size={120} />
                            </div>
                            <h3 className="text-2xl font-bold mb-8 relative z-10">Contact direct</h3>
                            <div className="space-y-6 relative z-10">
                                <div className="flex items-center gap-4 group cursor-pointer">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                                        <Mail size={20} />
                                    </div>
                                    <span className="text-white/80">{company.contact.email}</span>
                                </div>
                                <div className="flex items-center gap-4 group cursor-pointer">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                                        <Phone size={20} />
                                    </div>
                                    <span className="text-white/80">{company.contact.phone}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                                        <MapPin size={20} />
                                    </div>
                                    <span className="text-white/80">{company.contact.address}</span>
                                </div>
                            </div>
                            <Link
                                to="/#contact"
                                className="mt-10 inline-flex items-center gap-2 bg-white text-navy px-8 py-4 rounded-full font-bold hover:bg-blue-500 hover:text-white transition-all w-full justify-center group animate-pulse-soft"
                            >
                                Obtenir un devis <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyDetails;
