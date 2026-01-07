import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Play, Pause, Star, Users, Wifi, Coffee, Waves } from 'lucide-react';

const Rooms = () => {
    const { resort } = useOutletContext();
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [videoError, setVideoError] = useState(false);

    // Optimized Cloudinary URL for faster loading
    const cloudinaryVideoUrl = "https://res.cloudinary.com/do17o5p4y/video/upload/q_auto:eco,f_auto,so_0.0/v1767783180/room_ixdabx.mp4";
    const posterImageUrl = "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1600&auto=format&fit=crop&q=70";

    // Start loading video immediately in background
    useEffect(() => {
        if (!videoRef.current) return;

        const video = videoRef.current;

        // Preload video in background
        video.preload = 'metadata';
        video.src = cloudinaryVideoUrl;

        const handleCanPlay = () => {
            setIsVideoLoaded(true);
            // Auto-play with error handling
            video.play().catch(e => {
                console.log("Autoplay prevented:", e);
                video.muted = true;
                video.play().catch(console.error);
            });
        };

        const handleLoadedData = () => {
            // Video data loaded, start preloading more
            video.preload = 'auto';
        };

        const handleError = () => {
            console.error("Video failed to load");
            setVideoError(true);
        };

        // Set timeout to show video even if loading takes too long
        const loadTimeout = setTimeout(() => {
            if (!isVideoLoaded && !videoError) {
                console.log("Video loading timeout, showing anyway");
                setIsVideoLoaded(true);
            }
        }, 1500); // Max 1.5 second wait

        video.addEventListener('loadeddata', handleLoadedData);
        video.addEventListener('canplay', handleCanPlay, { once: true });
        video.addEventListener('error', handleError, { once: true });

        return () => {
            clearTimeout(loadTimeout);
            video.removeEventListener('loadeddata', handleLoadedData);
            video.removeEventListener('canplay', handleCanPlay);
            video.removeEventListener('error', handleError);
        };
    }, []);


    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section with Premium Video Loading */}
            <div className="relative h-[60vh] overflow-hidden">
                {/* Layer 1: High-quality poster image (instantly visible) */}
                <img
                    src={posterImageUrl}
                    alt="Luxury Rooms Banner"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isVideoLoaded && !videoError ? 'opacity-0' : 'opacity-100'
                        }`}
                    loading="eager"
                    decoding="sync"
                />

                {/* Layer 2: Video (loads in background, fades in when ready) */}
                {!videoError && (
                    <video
                        ref={videoRef}
                        muted
                        loop
                        playsInline
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'
                            }`}
                        style={{
                            willChange: 'opacity',
                            transform: 'translateZ(0)'
                        }}
                    />
                )}

                {/* Fallback message if video fails */}
                {videoError && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                        <p className="text-white/80 text-sm">Showing high-quality image instead</p>
                    </div>
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

                {/* Loading indicator (briefly shows while video loads) */}
                {!isVideoLoaded && !videoError && (
                    <div className="absolute bottom-6 right-6 z-10">
                        <div className="bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                            <div className="flex items-center space-x-1">
                                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Title content */}
                <div className="absolute inset-0 flex items-center">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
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
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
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
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.07 }}
                            whileHover={{
                                y: -8,
                                transition: { duration: 0.2 }
                            }}
                            className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group"
                        >
                            {/* Room Image Container - Zoomed out slightly */}
                            <div className="h-80 overflow-hidden relative">
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    style={{
                                        objectPosition: 'center 30%', // Slightly higher to show more room
                                        transform: 'scale(0.95)', // Initial zoom out
                                        transformOrigin: 'center'
                                    }}
                                    loading="lazy"
                                />
                            </div>

                            {/* Room details */}
                            <div className="p-8">
                                <h2 className="text-3xl font-bold mb-4">{room.name}</h2>
                                <button className={`w-full py-4 rounded-xl font-bold text-white transition-all hover:opacity-90 ${resort.themeColor} hover:scale-[1.02] active:scale-95`}>
                                    Book This Room
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Info */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="mt-20 bg-gradient-to-r from-gray-50 to-white p-8 rounded-2xl border border-gray-200 text-center"
                >
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Need Help Choosing?
                    </h3>
                    <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                        Our concierge team is available 24/7 to help you select the perfect room
                        for your stay. Contact us for personalized recommendations.
                    </p>
                    <button className={`px-8 py-3 ${resort.themeColor} text-white rounded-full font-semibold hover:bg-opacity-90 transition-colors hover:scale-105 active:scale-95`}>
                        Contact Concierge
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default Rooms;