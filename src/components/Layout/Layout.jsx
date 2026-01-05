import React from 'react';
import { Outlet, useParams, Navigate, Link } from 'react-router-dom';
import Header from './Header';
import { resorts } from '../../data/resorts';
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

const Layout = () => {
    const { resortSlug } = useParams();
    const resort = resorts.find((r) => r.slug === resortSlug);
    const currentYear = new Date().getFullYear();

    if (!resort) {
        return <Navigate to="/" replace />;
    }

    // SocialLink component definition
    const SocialLink = ({ href, icon, label }) => (
        <a
            href={href}
            aria-label={label}
            className="w-10 h-10 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center transition-colors group"
            target="_blank"
            rel="noopener noreferrer"
        >
            <span className="text-slate-400 group-hover:text-white transition-colors">
                {icon}
            </span>
        </a>
    );

    // FooterLink component definition
    const FooterLink = ({ to, children }) => (
        <li>
            <Link
                to={to}
                className="hover:text-white transition-colors flex items-center gap-2 group"
            >
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                {children}
            </Link>
        </li>
    );

    return (
        <div className="flex flex-col min-h-screen font-sans antialiased text-slate-800 bg-slate-50">
            {/* Header */}
            <Header resort={resort} />

            {/* Main Content */}
            <main className="flex-grow w-full">
                {/* Outlet renders the child route content */}
                <Outlet context={{ resort }} />
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
                <div className="container mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {/* Brand Section */}
                        <div className="space-y-4">
                            <h3 className="text-2xl font-serif font-bold text-white tracking-wide">
                                {resort.name}
                            </h3>
                            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
                                {resort.description || "Experience luxury and tranquility in the heart of nature. Your perfect getaway awaits."}
                            </p>
                            <div className="flex items-center gap-4 pt-2">
                                <SocialLink href="#" icon={<Facebook size={18} />} label="Facebook" />
                                <SocialLink href="#" icon={<Instagram size={18} />} label="Instagram" />
                                <SocialLink href="#" icon={<Twitter size={18} />} label="Twitter" />
                                <SocialLink href="#" icon={<Linkedin size={18} />} label="LinkedIn" />
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg font-semibold text-white mb-6">Explore</h4>
                            <ul className="space-y-3 text-sm">
                                <FooterLink to="#">About Us</FooterLink>
                                <FooterLink to="#">Accommodations</FooterLink>
                                <FooterLink to="#">Dining & Bar</FooterLink>
                                <FooterLink to="#">Experiences</FooterLink>
                                <FooterLink to="#">Gallery</FooterLink>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
                            <ul className="space-y-4 text-sm">
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                                    <span>Kodagu-Coorg, Karnataka, India<br />Pin: 685571252612</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                                    <a href="tel:+919876543210" className="hover:text-white transition-colors">
                                        +91 98765 43210
                                    </a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 text-emerald-400 shrink-0" />
                                    <a href={`mailto:info@${resortSlug.replace('-', '')}resort.com`} className="hover:text-white transition-colors break-all">
                                        info@{resortSlug.replace('-', '')}resort.com
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Newsletter / Call to Action */}
                        <div>
                            <h4 className="text-lg font-semibold text-white mb-6">Stay Updated</h4>
                            <p className="text-sm text-slate-400 mb-4">
                                Subscribe to receive exclusive offers and latest news.
                            </p>
                            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    className="px-4 py-2 bg-slate-800 border border-slate-700 rounded focus:outline-none focus:border-emerald-400 text-sm text-white transition-colors"
                                />
                                <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded transition-colors flex items-center justify-center gap-2">
                                    Subscribe <ArrowRight size={16} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="bg-slate-950 py-6 border-t border-slate-800">
                    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                        <p>&copy; {currentYear} {resort.name}. All rights reserved.</p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;