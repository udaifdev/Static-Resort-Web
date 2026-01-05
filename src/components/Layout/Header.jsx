import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ resort }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const handleSwitchResort = () => {
        const currentPath = location.pathname;
        const currentSlug = resort.slug;
        const targetSlug = currentSlug === 'unnathi-resort' ? 'mountain-view-resort' : 'unnathi-resort';
        const newPath = currentPath.replace(currentSlug, targetSlug);
        navigate(newPath);
        setIsMobileMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '' },
        { name: 'Rooms', path: 'rooms' },
        { name: 'Dining', path: 'dining' },
        { name: 'Activities', path: 'activities' },
        { name: 'Gallery', path: 'gallery' },
        { name: 'Contact', path: 'contact' },
    ];

    return (
        <>
            <header
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${isScrolled || isMobileMenuOpen
                    ? 'bg-white/30 backdrop-blur-md shadow-sm h-20'
                    : 'bg-transparent h-24'
                    }`}
            >
                <div className="container mx-auto px-6 h-full flex items-center justify-between">
                    {/* Logo */}
                    <Link to={`/${resort.slug}`} className="relative z-50">
                        <span
                            className={`font-bold text-2xl tracking-tighter transition-colors duration-300 ${isScrolled || isMobileMenuOpen ? 'text-gray-900' : 'text-white'}`}
                        >
                            {resort.name.split(' ')[0]}
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path === '' ? `/${resort.slug}` : `/${resort.slug}/${link.path}`}
                                className={`font-medium transition-all duration-300 ${isScrolled
                                    ? 'text-sm text-gray-700 hover:text-emerald-600'
                                    : 'text-lg text-white/90 hover:text-white'
                                    } ${location.pathname === (link.path === '' ? `/${resort.slug}` : `/${resort.slug}/${link.path}`)
                                        ? 'underline underline-offset-4 decoration-2'
                                        : ''
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to={`/${resort.slug}/contact`}
                            className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 ${isScrolled
                                ? 'text-white bg-emerald-600 hover:bg-emerald-700 text-sm'
                                : 'text-emerald-900 bg-white hover:bg-gray-100 text-base'
                                }`}
                        >
                            Book Now
                        </Link>
                        <button
                            onClick={handleSwitchResort}
                            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ml-2 border ${isScrolled
                                ? 'text-emerald-700 border-emerald-600 hover:bg-emerald-50 text-sm'
                                : 'text-white border-white hover:bg-white/10 text-base'
                                }`}
                        >
                            Switch Resort
                        </button>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`md:hidden z-50 transition-colors ${isScrolled || isMobileMenuOpen ? 'text-gray-900' : 'text-white'}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay - Fixed to viewport */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />

                        {/* Mobile menu panel */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="fixed top-20 left-0 right-0 bg-white z-40 md:hidden shadow-lg"
                        >
                            <nav className="flex flex-col py-6 px-6">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path === '' ? `/${resort.slug}` : `/${resort.slug}/${link.path}`}
                                        className={`py-3 text-lg font-medium transition-colors ${location.pathname === (link.path === '' ? `/${resort.slug}` : `/${resort.slug}/${link.path}`)
                                            ? 'text-emerald-600'
                                            : 'text-gray-800 hover:text-emerald-600'
                                            }`}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <Link
                                    to={`/${resort.slug}/contact`}
                                    className="mt-4 px-6 py-3 rounded-full font-semibold text-white bg-emerald-600 hover:bg-emerald-700 text-center transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Book Now
                                </Link>
                                <button
                                    onClick={handleSwitchResort}
                                    className="mt-3 px-6 py-3 rounded-full font-medium text-emerald-700 border border-emerald-600 hover:bg-emerald-50 text-center transition-colors"
                                >
                                    Switch Resort
                                </button>
                            </nav>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;