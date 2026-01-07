import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Mail } from 'lucide-react';

const ContactModal = ({ isOpen, onClose, resort }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white/30 rounded-xl shadow-2xl p-8 max-w-md w-full relative z-10"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-200 hover:text-gray-400 transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold mb-2 text-gray-200">Plan Your Stay</h2>
                            <p className="text-gray-200 text-sm">
                                Get in touch with our team at {resort.name} to book your perfect vacation.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <a
                                href="tel:+919876543210"
                                className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
                            >
                                <div className={`p-3 rounded-full text-white bg-emerald-600`}>
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-semibold uppercase">Call Us</p>
                                    <p className="text-lg font-bold text-gray-800">+91 831 099 6730</p>
                                </div>
                            </a>

                            <a
                                href="mailto:reservations@resort.com"
                                className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
                            >
                                <div className={`p-3 rounded-full text-white bg-emerald-600`}>
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-semibold uppercase">Email Us</p>
                                    <p className="text-lg font-semibold text-gray-800">coorgluxuryresort@gmail.com</p>
                                </div>
                            </a>
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full mt-6 py-3 rounded-lg text-white font-semibold
             bg-gradient-to-b from-emerald-700 to-emerald-900
             hover:from-emerald-600 hover:to-emerald-800
             transition-all"
                        >
                            Close & Explore
                        </button>

                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ContactModal;
