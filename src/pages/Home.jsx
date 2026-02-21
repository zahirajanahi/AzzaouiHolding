import { Link } from 'react-router-dom';
import {
    ArrowRight, Users, Briefcase, FileText, Settings, ShieldCheck,
    Clock, CheckCircle, Mail, Phone, MapPin, Linkedin, Facebook, Twitter,
    Target, Eye, Heart
} from 'lucide-react';

import { companies } from '../data/companies';

const CompanyCard = ({ id, name, description, image, delay = '0s' }) => (
    <Link
        to={`/filiale/${id}`}
        className="group block bg-white rounded-[2.5rem] overflow-hidden soft-shadow card-hover border border-slate-100 opacity-0 animate-fade-up"
        style={{ animationDelay: delay }}
    >
        <div className="aspect-[16/10] overflow-hidden relative">
            <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/0 transition-colors duration-500" />
        </div>
        <div className="p-8">
            <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-blue-500 transition-colors">
                {name}
            </h3>
            <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                {description}
            </p>
            <div className="flex items-center gap-2 text-blue-500 font-bold text-sm">
                En savoir plus <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
        </div>
    </Link>
);

const Home = () => {
    return (
        <div className="bg-white overflow-x-hidden">
            {/* 1. Hero Section */}
            <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden bg-white">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-[#0A1F44]/5 rounded-bl-[15rem] -z-10 animate-fade-in opacity-50" />
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10" />

                <div className="container relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Text Content */}
                        <div className="animate-fade-left">
                            <h5 className="text-[#3B82F6] font-bold tracking-[0.25em] mb-6 uppercase text-xs">Expertise RH au Maroc</h5>
                            <h1 className="text-5xl md:text-7xl xl:text-8xl mb-8 leading-[1.05] tracking-tighter text-[#0A1F44] font-bold">
                                Votre partenaire <br />
                                <span className="text-[#3B82F6]">stratégique</span> <br />
                                au Maroc.
                            </h1>
                            <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-xl leading-relaxed opacity-0 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                                Azzaoui Holding accompagne les entreprises dans l'optimisation de leur capital humain avec réactivité, innovation et une conformité rigoureuse.
                            </p>
                            <div className="flex flex-wrap gap-5 opacity-0 animate-fade-up" style={{ animationDelay: '0.4s' }}>
                                <button className="btn-primary flex items-center gap-3 group px-10 py-5 animate-pulse-soft">
                                    Demander un devis <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="btn-outline px-10 py-5">
                                    Nos Filiales
                                </button>
                            </div>
                        </div>

                        {/* Image Content */}
                        <div className="relative hidden lg:block animate-fade-right" style={{ animationDelay: '0.3s' }}>
                            <div className="relative rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
                                    alt="Azzaoui Holding Corporate"
                                    className="w-full aspect-[4/5] object-cover scale-105 hover:scale-110 transition-transform duration-1000 animate-scale"
                                />
                                <div className="absolute inset-0 bg-navy/10" />
                            </div>

                            {/* Decorative Floating Card */}
                            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 animate-float">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-navy">500+</div>
                                        <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Experts Placés</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. About Section */}
            <section className="bg-muted section-rounded mx-4 md:mx-10 my-10 overflow-hidden">
                <div className="container py-20">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8 animate-fade-up">
                            <h2 className="text-4xl md:text-5xl font-bold">À propos d'Azzaoui Holding</h2>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                Fondée sur des valeurs d'excellence et d'intégrité, Azzaoui Holding s'est imposée comme un acteur majeur du conseil RH au Maroc. Nous comprenons les enjeux du marché local et offrons des solutions sur mesure pour les PME et les grandes entreprises.
                            </p>
                            <div className="grid sm:grid-cols-3 gap-8 pt-6">
                                <AboutItem icon={<Target size={24} />} title="Mission" text="Connecter les talents et les opportunités." delay="0.1s" />
                                <AboutItem icon={<Eye size={24} />} title="Vision" text="Devenir la référence RH premium au Maroc." delay="0.2s" />
                                <AboutItem icon={<Heart size={24} />} title="Valeurs" text="Transparence et Excellence." delay="0.3s" />
                            </div>
                        </div>
                        <div className="relative animate-fade-up flex justify-center lg:justify-end">
                            <div className="w-full max-w-md bg-white soft-shadow rounded-[3rem] p-12 flex flex-col justify-center gap-10 relative z-10">
                                <StatItem value="20+" label="Années d'expertise" color="text-[#0A1F44]" />
                                <StatItem value="500+" label="Collaborateurs placés" color="text-[#3B82F6]" />
                            </div>
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#3B82F6]/10 rounded-full -z-10" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Services Section */}
            <section className="py-24">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-up">
                        <h5 className="text-[#3B82F6] font-bold tracking-[0.2em] mb-4 uppercase text-xs">Nos Solutions RH</h5>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Des services complets pour votre croissance</h2>
                        <p className="text-slate-500 text-lg">Une gamme complète de solutions pour optimiser votre gestion du personnel.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ServiceCard
                            icon={<Users size={28} />}
                            title="Intérim & Mise à disposition"
                            description="Solutions de staffing flexibles et réactives pour vos besoins temporaires de personnel qualifié."
                            delay="0.1s"
                        />
                        <ServiceCard
                            icon={<Briefcase size={28} />}
                            title="Recrutement"
                            description="Sourcing et sélection rigoureuse des meilleurs talents pour vos postes permanents et stratégiques."
                            delay="0.2s"
                        />
                        <ServiceCard
                            icon={<FileText size={28} />}
                            title="Gestion de paie"
                            description="Externalisation sécurisée et conforme de votre paie pour une gestion sereine de vos échéances."
                            delay="0.3s"
                        />
                        <ServiceCard
                            icon={<Settings size={28} />}
                            title="Administration RH"
                            description="Gestion complète des contrats, congés et obligations sociales selon la législation marocaine."
                            delay="0.4s"
                        />
                        <ServiceCard
                            icon={<CheckCircle size={28} />}
                            title="Externalisation"
                            description="Optimisez vos coûts et concentrez-vous sur votre cœur de métier grâce à nos solutions BPO."
                            delay="0.5s"
                        />
                        <div className="bg-[#0A1F44] p-12 rounded-[3rem] flex flex-col justify-between text-white card-hover group cursor-pointer relative overflow-hidden opacity-0 animate-fade-up" style={{ animationDelay: '0.6s' }}>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold pt-2">Prêt à transformer vos RH ?</h3>
                                <p className="text-white/70 mb-8 pt-4">Découvrez comment nos solutions innovantes peuvent propulser votre entreprise vers de nouveaux sommets.</p>
                            </div>
                            <button className="flex items-center gap-2 font-bold text-white group-hover:text-[#3B82F6] transition-colors relative z-10">
                                Tous nos services <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <div className="absolute top-0 right-0 p-8 text-white/5 -rotate-12 translate-x-4 -translate-y-4">
                                <Settings size={120} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Nos Filiales Section */}
            <section className="bg-slate-50 py-32" id="filiales">
                <div className="container">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div className="animate-fade-up">
                            <span className="text-blue-500 font-semibold tracking-wider uppercase text-sm mb-4 block">
                                Notre Écosystème
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold text-navy leading-tight">
                                Nos Filiales & <br /> Partenaires
                            </h2>
                        </div>
                        <p className="text-slate-500 max-w-md animate-fade-up" style={{ animationDelay: '0.1s' }}>
                            Découvrez les différentes entités du groupe Azzaoui Holding, chacune spécialisée pour répondre à vos besoins RH spécifiques.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {companies.map((company, index) => (
                            <CompanyCard
                                key={company.id}
                                id={company.id}
                                name={company.name}
                                description={company.description}
                                image={company.image}
                                delay={`${0.2 + index * 0.1}s`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Why Choose Us */}
            <section className="bg-muted border-y border-border py-20">
                <div className="container">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center md:text-left">
                        <AdvantageBlock icon={<ShieldCheck size={36} />} title="Expertise RH" description="Une équipe de consultants seniors à votre écoute." />
                        <AdvantageBlock icon={<Clock size={36} />} title="Réactivité" description="Intervention rapide pour tous vos besoins urgents." />
                        <AdvantageBlock icon={<Target size={36} />} title="Conformité Légale" description="Garantie de respect de la législation sociale marocaine." />
                        <AdvantageBlock icon={<Heart size={36} />} title="Accompagnement" description="Un suivi personnalisé pour chaque client." />
                    </div>
                </div>
            </section>

            {/* 5. CTA Section */}
            <section className="bg-navy py-32 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-blue-500/5 -skew-y-3 translate-y-32 scale-150" />
                <div className="container relative z-10">
                    <h2 className="text-4xl md:text-6xl font-bold mb-10 text-white max-w-4xl mx-auto leading-[1.1] !text-white">
                        Optimisez votre gestion RH dès aujourd’hui
                    </h2>
                    <p className="text-white/70 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                        Faites le choix d'un partenaire fiable pour accompagner votre croissance au Maroc.
                    </p>
                    <button className="bg-white text-[#0A1F44] px-14 py-6 rounded-full font-bold hover:bg-[#3B82F6] hover:text-white transition-all text-lg shadow-2xl">
                        Contactez-nous maintenant
                    </button>
                </div>
            </section>

            {/* 6. Contact Section */}
            <section className="bg-white py-32" id="contact">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-24 items-start">
                        <div className="animate-fade-up">
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">Discutons de vos besoins</h2>
                            <p className="text-slate-600 mb-16 text-lg leading-relaxed">
                                Notre équipe est disponible pour étudier vos problématiques RH et vous proposer une solution sur mesure.
                            </p>

                            <div className="space-y-10 mb-16">
                                <ContactInfo icon={<Mail size={22} />} title="Email" detail="contact@azzaouiholding.com" />
                                <ContactInfo icon={<Phone size={22} />} title="Téléphone" detail="+212 6 61 00 00 00" />
                                <ContactInfo icon={<MapPin size={22} />} title="Siège Social" detail="Casablanca, Maroc" />
                            </div>

                            <div className="w-full h-80 bg-slate-100 rounded-[3rem] overflow-hidden grayscale relative flex items-center justify-center border border-slate-200 group">
                                <div className="text-center group-hover:scale-105 transition-transform duration-500">
                                    <MapPin size={48} className="text-[#0A1F44]/20 mx-auto mb-4" />
                                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Casablanca</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white soft-shadow p-14 rounded-[3rem] border border-slate-50 animate-fade-up relative">
                            <div className="absolute top-0 right-0 p-8 text-blue-500/5 -rotate-12">
                                <Mail size={120} />
                            </div>
                            <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <InputField label="Nom complet" placeholder="Nom Prénom" />
                                    <InputField label="Email" placeholder="nom@entreprise.ma" />
                                </div>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <InputField label="Téléphone" placeholder="+212 ..." />
                                    <InputField label="Entreprise" placeholder="Nom de votre société" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-sm font-bold text-[#0A1F44] tracking-tight">Message</label>
                                    <textarea
                                        className="w-full bg-slate-50 border-none rounded-3xl p-5 min-h-[180px] focus:ring-2 focus:ring-[#3B82F6] transition-all outline-none text-slate-700"
                                        placeholder="Comment pouvons-nous vous aider ?"
                                    ></textarea>
                                </div>
                                <button className="btn-primary w-full py-6 text-lg tracking-tight">Envoyer la demande</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

const AboutItem = ({ icon, title, text, delay = '0s' }) => (
    <div className="flex flex-col gap-3 opacity-0 animate-fade-up" style={{ animationDelay: delay }}>
        <div className="w-12 h-12 bg-white soft-shadow rounded-2xl flex items-center justify-center text-[#3B82F6]">
            {icon}
        </div>
        <h4 className="text-lg font-bold">{title}</h4>
        <p className="text-sm text-slate-500 leading-relaxed">{text}</p>
    </div>
);

const StatItem = ({ value, label, color }) => (
    <div className="space-y-2">
        <span className={`text-6xl font-extrabold tracking-tighter ${color}`}>{value}</span>
        <p className="text-slate-500 font-bold uppercase tracking-[0.15em] text-[10px]">{label}</p>
    </div>
);

const ServiceCard = ({ icon, title, description, delay = '0s' }) => (
    <div
        className="bg-white p-12 rounded-[3rem] border border-slate-50 soft-shadow card-hover group cursor-pointer opacity-0 animate-fade-up"
        style={{ animationDelay: delay }}
    >
        <div className="w-16 h-16 bg-slate-50 text-[#3B82F6] rounded-2xl flex items-center justify-center mb-10 group-hover:bg-[#3B82F6] group-hover:text-white transition-all duration-500 shadow-sm">
            {icon}
        </div>
        <h3 className="text-2xl font-bold mb-5 group-hover:text-[#3B82F6] transition-colors">{title}</h3>
        <p className="text-slate-500 leading-relaxed text-sm">
            {description}
        </p>
    </div>
);

const AdvantageBlock = ({ icon, title, description }) => (
    <div className="flex flex-col gap-5 animate-fade-up group">
        <div className="text-[#3B82F6] mb-2 group-hover:scale-110 transition-transform duration-300 inline-block mx-auto md:mx-0">
            {icon}
        </div>
        <h4 className="text-xl font-bold">{title}</h4>
        <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
    </div>
);

const ContactInfo = ({ icon, title, detail }) => (
    <div className="flex gap-6 items-center">
        <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-[#0A1F44] soft-shadow border border-white">
            {icon}
        </div>
        <div>
            <h4 className="font-bold text-[#0A1F44]">{title}</h4>
            <p className="text-slate-500">{detail}</p>
        </div>
    </div>
);

const InputField = ({ label, placeholder }) => (
    <div className="space-y-3">
        <label className="text-sm font-bold text-[#0A1F44] tracking-tight">{label}</label>
        <input
            type="text"
            className="w-full bg-slate-50 border-none rounded-2xl p-5 focus:ring-2 focus:ring-[#3B82F6] transition-all outline-none text-slate-700"
            placeholder={placeholder}
        />
    </div>
);

export default Home;
