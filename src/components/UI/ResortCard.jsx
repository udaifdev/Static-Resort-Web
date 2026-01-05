import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ResortCard = ({ resort }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 w-full md:w-96 cursor-pointer group"
        >
            <Link to={`/${resort.slug}`} className="block h-full">
                <div className="relative h-64 overflow-hidden">
                    <img
                        src={resort.heroPoster}
                        alt={resort.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-2xl font-bold mb-1">{resort.name}</h3>
                        <p className="text-sm opacity-90 flex items-center gap-1 group-hover:translate-x-2 transition-transform">
                            Explore Resort <ArrowRight size={16} />
                        </p>
                    </div>
                </div>
                <div className="p-6">
                    <p className="text-gray-600 line-clamp-3 mb-4 text-sm leading-relaxed">
                        {resort.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {resort.amenities.slice(0, 3).map((amenity, index) => (
                            <span key={index} className="px-3 py-1 bg-gray-100 text-xs rounded-full text-gray-700 font-medium">
                                {amenity.label}
                            </span>
                        ))}
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default ResortCard;
