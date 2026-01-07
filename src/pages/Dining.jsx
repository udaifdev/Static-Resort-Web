import React, { useRef, useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Coffee, Wine, Salad, ChefHat, Clock, MapPin, Star, Users, Shield } from 'lucide-react';

const Dining = () => {
    const { resort } = useOutletContext();
    const videoRef = useRef(null);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [videoError, setVideoError] = useState(false);

    // Optimized Cloudinary URL for faster loading
    const cloudinaryVideoUrl = "https://res.cloudinary.com/do17o5p4y/video/upload/q_auto:eco,f_auto,so_0.0/v1767783157/food_cs4mew.mp4";
    const posterImageUrl = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&auto=format&fit=crop&q=70";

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

    const restaurants = [
        {
            id: 1,
            name: "The Forest View Restaurant",
            type: "Multi-cuisine",
            description: "Experience fine dining with panoramic views of the surrounding forest. Our chef prepares international and local delicacies.",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop&q=60",
            timing: "7:00 AM - 11:00 PM",
            specialties: ["Kerala Sadya", "Continental", "Seafood Grill"],
            icon: ChefHat,
            color: "bg-amber-600"
        },
        {
            id: 2,
            name: "Riverside Café",
            type: "Casual Dining",
            description: "Relax by the river with light snacks, coffee, and refreshing beverages in a casual setting.",
            image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&auto=format&fit=crop&q=60",
            timing: "6:30 AM - 10:00 PM",
            specialties: ["Fresh Coffee", "Sandwiches", "Desserts"],
            icon: Coffee,
            color: "bg-emerald-600"
        },
        {
            id: 3,
            name: "Peak View Lounge",
            type: "Bar & Lounge",
            description: "Enjoy sunset cocktails and premium spirits with breathtaking mountain views.",
            image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&auto=format&fit=crop&q=60",
            timing: "4:00 PM - 12:00 AM",
            specialties: ["Cocktails", "Wine Selection", "Tapas"],
            icon: Wine,
            color: "bg-purple-600"
        },
        {
            id: 4,
            name: "Organic Garden Bistro",
            type: "Vegetarian & Healthy",
            description: "Farm-to-table experience with organic vegetables grown in our own garden.",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=60",
            timing: "8:00 AM - 9:00 PM",
            specialties: ["Salads", "Smoothies", "Vegan Options"],
            icon: Salad,
            color: "bg-green-600"
        }
    ];

    const signatureDishes = [
        {
            name: "Kerala Sadya",
            description: "Traditional feast served on banana leaf with 12+ items",
            image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=60"
        },
        {
            name: "Seafood Platter",
            description: "Fresh catch of the day with local spices and herbs",
            image: "https://skinnyms.com/wp-content/uploads/2014/07/Grilled-Seafood-and-Vegetable-Platter.jpg"
        },
        {
            name: "Mountain Trout",
            description: "River trout grilled with lemon butter sauce",
            image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=60"
        },
        {
            name: "Jackfruit Biryani",
            description: "Vegan biryani made with locally sourced jackfruit",
            image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/kathal_biryani.webp"
        }
    ];

    const diningFeatures = [
        { icon: Shield, label: "Hygiene Certified", description: "5-star hygiene rating" },
        { icon: Users, label: "Family Friendly", description: "Kids menu available" },
        { icon: Clock, label: "24/7 Room Service", description: "All-day dining option" },
        { icon: MapPin, label: "Scenic Locations", description: "Beautiful views from every table" }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section with Premium Video Loading */}
            <div className="relative h-[60vh] overflow-hidden">
                {/* Layer 1: High-quality poster image (instantly visible) */}
                <img
                    src={posterImageUrl}
                    alt="Dining Experiences Banner"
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
                                Dining Experiences
                            </h1>
                            <p className="text-xl text-gray-200">
                                Culinary journeys at {resort.name}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Rest of the component remains the same */}
            <div className="container mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        A Feast for All Senses
                    </h2>
                    <div className={`h-1 w-20 mx-auto ${resort.themeColor} mb-6`} />
                    <p className="text-gray-600 text-lg">
                        From traditional Kerala cuisine to international favorites, our restaurants
                        offer diverse dining experiences with fresh, locally sourced ingredients.
                    </p>
                </motion.div>

                {/* Features */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                    {diningFeatures.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 + (idx * 0.1) }}
                            whileHover={{
                                y: -8,
                                scale: 1.03,
                                transition: { duration: 0.2 }
                            }}
                            className="text-center p-6 bg-gray-50 rounded-xl"
                        >
                            <div className={`w-14 h-14 ${resort.themeColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                <feature.icon className="text-white" size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1">{feature.label}</h3>
                            <p className="text-sm text-gray-500">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Restaurants */}
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Restaurants</h2>
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {restaurants.map((restaurant, index) => (
                        <motion.div
                            key={restaurant.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={restaurant.image}
                                    alt={restaurant.name}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                />
                                <div className={`absolute top-4 left-4 ${restaurant.color} text-white px-4 py-1 rounded-full text-sm font-bold`}>
                                    {restaurant.type}
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{restaurant.name}</h3>
                                        <div className="flex items-center gap-2 text-gray-500">
                                            <Clock size={16} />
                                            <span className="text-sm">{restaurant.timing}</span>
                                        </div>
                                    </div>
                                    <div className={`${restaurant.color} p-3 rounded-full`}>
                                        <restaurant.icon className="text-white" size={20} />
                                    </div>
                                </div>
                                <p className="text-gray-600 mb-4">{restaurant.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {restaurant.specialties.map((specialty, idx) => (
                                        <span key={idx} className="px-3 py-1 bg-gray-100 text-sm rounded-full text-gray-700">
                                            {specialty}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Signature Dishes */}
                <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Signature Dishes</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {signatureDishes.map((dish, idx) => (
                            <div key={idx} className="text-center">
                                <div className="w-full h-40 overflow-hidden rounded-xl mb-4">
                                    <img
                                        src={dish.image}
                                        alt={dish.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="font-bold text-gray-900 mb-1">{dish.name}</h3>
                                <p className="text-sm text-gray-500">{dish.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Booking Info */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center p-8 bg-gray-900 text-white rounded-2xl"
                >
                    <h3 className="text-2xl font-bold mb-4">Reservations & Information</h3>
                    <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                        For table reservations, private dining, or special dietary requirements,
                        please contact our dining concierge.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className={`px-6 py-3 ${resort.themeColor} text-white rounded-full font-semibold hover:bg-opacity-90 transition-colors`}>
                            Book a Table
                        </button>
                        <button className="px-6 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                            View Menu
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Dining;