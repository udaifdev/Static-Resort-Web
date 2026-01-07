import React, { useRef, useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mountain, Waves, Flame, Gamepad2, TreePine, Music, Users, Camera, Trophy, Bike, Bird } from 'lucide-react';

const Activities = () => {
    const { resort } = useOutletContext();
    const videoRef = useRef(null);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [videoError, setVideoError] = useState(false);

    // Optimized Cloudinary URLs
    const cloudinaryVideoUrl = "https://res.cloudinary.com/do17o5p4y/video/upload/q_auto:eco,f_auto,so_0.0/v1767783138/cycling_fqmkdy.mp4";
    const posterImageUrl = "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1600&auto=format&fit=crop&q=70";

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

    const activities = [
        {
            id: 1,
            title: "Trekking",
            icon: Mountain,
            description: "Guided mountain treks through scenic trails with experienced guides.",
            image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&auto=format&fit=crop&q=60",
            color: "bg-orange-500"
        },
        {
            id: 2,
            title: "Swimming Pool",
            icon: Waves,
            description: "Infinity pool with breathtaking views, open from sunrise to sunset.",
            image: "https://res.cloudinary.com/do17o5p4y/image/upload/v1767814213/WhatsApp_Image_2026-01-06_at_3.33.12_PM_1_uosxcx.jpg",
            color: "bg-blue-500"
        },
        {
            id: 3,
            title: "Camp Fire",
            icon: Flame,
            description: "Evening campfire sessions with storytelling and marshmallow roasting.",
            image: "https://kuruvaislandresort.com/img/facilities/campfire/campfire-kuruva-wayanad-01.webp",
            color: "bg-red-500"
        },
        {
            id: 4,
            title: "Indoor Games",
            icon: Gamepad2,
            description: "Board games, table tennis, carrom, and chess in our games room.",
            image: "https://bargurhillsideresort.com/wp-content/uploads/2023/08/2-1.jpg",
            color: "bg-purple-500"
        },
        {
            id: 5,
            title: "Outdoor Games",
            icon: Trophy,
            description: "Volleyball, badminton, archery, and more in our sports arena.",
            image: "https://treebonesresort.in/wp-content/uploads/2023/10/Outdoor-Sports-Activities-Treebones-Resort-Adventure-Park-550x825.jpg",
            color: "bg-green-500"
        },
        {
            id: 6,
            title: "Nature Walk",
            icon: TreePine,
            description: "Guided morning walks through our private forest trails.",
            image: "https://res.cloudinary.com/do17o5p4y/image/upload/v1767787098/WhatsApp_Image_2026-01-06_at_3.31.40_PM_zvudsu.jpg",
            color: "bg-emerald-500"
        },
        {
            id: 7,
            title: "Bonfire + Music",
            icon: Music,
            description: "Live music sessions around bonfire under the starry sky.",
            image: "https://indriyaresorts.com/images/resorts/birds-valley/activity-camp-fire.jpg",
            color: "bg-amber-500"
        },
        {
            id: 8,
            title: "Kids Play Area",
            icon: Users,
            description: "Safe and fun playground with swings, slides, and supervised activities.",
            image: "https://res.cloudinary.com/do17o5p4y/image/upload/v1767787141/WhatsApp_Image_2026-01-06_at_3.28.24_PM_2_zr9rlw.jpg",
            color: "bg-pink-500"
        },
        {
            id: 9,
            title: "Photography Spots",
            icon: Camera,
            description: "Designated scenic spots perfect for capturing memorable moments.",
            image: "https://res.cloudinary.com/do17o5p4y/image/upload/v1767788574/2025-01-11_5_vjt9sd.webp",
            color: "bg-gray-500"
        },
        {
            id: 11,
            title: "Bird Watching",
            icon: Bird,
            description: "Spot exotic birds in their natural habitat with expert guides.",
            image: "https://res.cloudinary.com/do17o5p4y/image/upload/v1767788577/2025-01-11_3_tldklv.webp",
            color: "bg-indigo-500"
        },
        {
            id: 12,
            title: "Cycling",
            icon: Bike,
            description: "Mountain biking through adventurous trails with rental bikes available.",
            image: "https://res.cloudinary.com/do17o5p4y/image/upload/v1767814209/WhatsApp_Image_2026-01-06_at_3.33.12_PM_2_vpnouh.jpg",
            color: "bg-cyan-500"
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section with Optimized Video Loading */}
            <div className="relative h-[60vh] overflow-hidden">
                {/* Layer 1: High-quality poster image (instantly visible) */}
                <img
                    src={posterImageUrl}
                    alt="Activities Banner"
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
                                Activities & Experiences
                            </h1>
                            <p className="text-xl text-gray-200">
                                Discover unforgettable adventures at {resort.name}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Activities Grid */}
            <div className="container mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Endless Entertainment Awaits
                    </h2>
                    <div className={`h-1 w-20 mx-auto ${resort.themeColor} mb-6`} />
                    <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
                        From adventurous treks to relaxing yoga sessions, we offer a wide range of activities
                        for guests of all ages. Each experience is designed to create lasting memories.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {activities.map((activity, index) => (
                        <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.07 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: { duration: 0.2 }
                            }}
                            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
                        >
                            {/* Activity Image */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={activity.image}
                                    alt={activity.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className={`absolute top-4 left-4 ${activity.color} text-white p-2 rounded-lg`}>
                                    <activity.icon size={24} />
                                </div>
                            </div>

                            {/* Activity Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{activity.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                    {activity.description}
                                </p>

                                {/* Feature Tags */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                                        All Ages
                                    </span>
                                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                                        Guided
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Info Section */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="mt-20 bg-gradient-to-r from-gray-50 to-white p-8 rounded-2xl border border-gray-200 text-center"
                >
                    <div className="max-w-3xl mx-auto">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            Plan Your Adventure
                        </h3>
                        <p className="text-gray-600 mb-6">
                            All activities are included in your stay. Some activities require prior booking.
                            Our activity desk is open daily from 7 AM to 9 PM to assist with scheduling.
                        </p>
                        <button className={`px-8 py-3 ${resort.themeColor} text-white rounded-full font-semibold hover:opacity-90 transition-all hover:scale-105 active:scale-95`}>
                            Schedule Activities at Front Desk
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Activities;