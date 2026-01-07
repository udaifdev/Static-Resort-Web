import React from 'react';
import { resorts } from '../data/resorts';
import ResortCard from '../components/UI/ResortCard';
import { motion } from 'framer-motion';

const Landing = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-6 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-100/50 to-transparent pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16 relative z-10"
            >
                <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 mb-4">
                    Choose Your Paradise In Coorg
                </h1>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                    Select a destination to begin your journey into luxury and nature.
                </p>
            </motion.div>

            <div className="flex flex-col md:flex-row gap-8 md:gap-12 relative z-10">
                {resorts.map((resort, index) => (
                    <motion.div
                        key={resort.id}
                        initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                    >
                        <ResortCard resort={resort} />
                    </motion.div>
                ))}
            </div>

            <div className="mt-16 text-sm text-gray-400">
                © {new Date().getFullYear()} Resort Group. All rights reserved.
            </div>
        </div>
    );
};

export default Landing;
