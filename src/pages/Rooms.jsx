import React, { useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Play, Pause, Star, Users, Wifi, Coffee, Waves } from 'lucide-react';

const Rooms = () => {
    const { resort } = useOutletContext();
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);

    const toggleVideo = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    // Room amenities icons mapping
    const getAmenityIcon = (feature) => {
        const featureMap = {
            'King Bed': <Users size={16} className="text-emerald-500" />,
            'Queen Bed': <Users size={16} className="text-emerald-500" />,
            'AC': <Wifi size={16} className="text-blue-500" />,
            'Garden View': <Star size={16} className="text-yellow-500" />,
            'Balcony': <Star size={16} className="text-yellow-500" />,
            'Mountain View': <Star size={16} className="text-yellow-500" />,
            'Jacuzzi': <Waves size={16} className="text-cyan-500" />,
            'Private Pool': <Waves size={16} className="text-cyan-500" />,
            'Butler Service': <Users size={16} className="text-purple-500" />,
            'Private Garden': <Star size={16} className="text-green-500" />,
            'Kitchenette': <Coffee size={16} className="text-amber-500" />,
            'Forest View': <Star size={16} className="text-green-500" />,
            'Minibar': <Coffee size={16} className="text-red-500" />,
            'Work Desk': <Wifi size={16} className="text-gray-500" />,
            'Coffee Maker': <Coffee size={16} className="text-amber-500" />,
            'Fireplace': <Star size={16} className="text-orange-500" />,
            'Private Deck': <Star size={16} className="text-blue-500" />,
            'Romantic Decor': <Star size={16} className="text-pink-500" />,
            'Champagne': <Coffee size={16} className="text-yellow-500" />,
            'Couple Spa': <Waves size={16} className="text-purple-500" />,
        };
        return featureMap[feature] || <Check size={14} className="text-emerald-500" />;
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section with Video */}
            <div className="relative h-[60vh] overflow-hidden">
                <video
                    src="/videos/room.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                >

                    {/* Fallback image if video doesn't load */}
                    <img
                        src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1600&auto=format&fit=crop&q=80"
                        alt="Rooms Banner"
                        className="w-full h-full object-cover"
                    />
                </video>

                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

                {/* Video Control Button */}
                <button
                    onClick={toggleVideo}
                    className="absolute bottom-6 right-6 z-10 bg-white/20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/30 transition-colors"
                >
                    {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>

                <div className="absolute inset-0 flex items-center">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="max-w-2xl"
                        >
                            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                                Luxury Accommodations
                            </h1>
                            <p className="text-xl text-gray-200">
                                Experience comfort and elegance at {resort.name}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Rooms Section */}
            <div className="container mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Rooms</h2>
                    <div className={`h-1 w-20 mx-auto ${resort.themeColor} mb-6`} />
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Choose from our selection of luxury accommodations, designed for comfort and elegance.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {resort.rooms.map((room, index) => (
                        <motion.div
                            key={room.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="h-80 overflow-hidden relative">
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                                />
                                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                                    <p className="text-sm font-medium opacity-90 uppercase tracking-widest">Starting from</p>
                                    <p className="text-3xl font-bold">{room.price}</p>
                                </div>
                            </div>
                            <div className="p-8">
                                <h2 className="text-3xl font-bold mb-4">{room.name}</h2>
                                <div className="flex flex-wrap gap-3 mb-8">
                                    {room.features.map((feature, idx) => (
                                        <span key={idx} className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600">
                                            {getAmenityIcon(feature)} {feature}
                                        </span>
                                    ))}
                                </div>
                                <button className={`w-full py-4 rounded-xl font-bold text-white transition-all hover:opacity-90 ${resort.themeColor} hover:scale-[1.02]`}>
                                    Book This Room
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Info */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-20 bg-gradient-to-r from-gray-50 to-white p-8 rounded-2xl border border-gray-200 text-center"
                >
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Need Help Choosing?
                    </h3>
                    <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                        Our concierge team is available 24/7 to help you select the perfect room
                        for your stay. Contact us for personalized recommendations.
                    </p>
                    <button className={`px-8 py-3 ${resort.themeColor} text-white rounded-full font-semibold hover:bg-opacity-90 transition-colors`}>
                        Contact Concierge
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default Rooms;