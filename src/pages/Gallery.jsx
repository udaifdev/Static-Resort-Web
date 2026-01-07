import React, { useRef, useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const Gallery = () => {
    const { resort } = useOutletContext();
    const videoRef = useRef(null);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [videoError, setVideoError] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [activeCategory, setActiveCategory] = useState('all');
    const [videoPlaying, setVideoPlaying] = useState(true);

    // Optimized Cloudinary URLs
    const cloudinaryVideoUrl = "https://res.cloudinary.com/do17o5p4y/video/upload/q_auto:eco,f_auto,so_0.0/v1767783187/resort-banner_uis03p.mp4";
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

    // Gallery data for Unnathi Resort
    const mountainViewImages = {
        all: [
            { id: 0, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787708/WhatsApp_Image_2026-01-06_at_3.28.24_PM_dolnru.jpg', category: 'nature', alt: 'Pleaceful Nature' },
            { id: 1, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787707/WhatsApp_Image_2026-01-06_at_3.28.23_PM_1_b6gz1m.jpg', category: 'nature', alt: 'Adventure' },
            { id: 2, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787114/WhatsApp_Image_2026-01-06_at_3.31.38_PM_1_cwqlpk.jpg', category: 'nature', alt: 'Nature View' },
            { id: 3, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787111/WhatsApp_Image_2026-01-06_at_3.31.39_PM_y58akp.jpg', category: 'nature', alt: 'Nature View Room path' },
            { id: 4, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788256/WhatsApp_Image_2026-01-06_at_3.28.22_PM_2_ylamv4.jpg', category: 'nature', alt: 'Forest Trail' },
            { id: 5, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788575/2024-10-18_2_tn60mw.webp', category: 'nature', alt: 'Balcony' },
            { id: 6, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787119/WhatsApp_Image_2026-01-06_at_3.31.42_PM_hhgwez.jpg', category: 'rooms', alt: 'Balcony' },
            { id: 7, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788577/2025-01-11_pnwoch.webp', category: 'rooms', alt: 'Reception' },
            { id: 8, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788577/2025-01-11_3_tldklv.webp', category: 'rooms', alt: 'Cottage View' },
            { id: 9, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788576/2024-10-18_1_nduue3.webp', category: 'rooms', alt: 'Balcony Glass Door' },
            { id: 10, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788575/2025-01-11_2_wugahz.webp', category: 'rooms', alt: 'Luxury Bedroom' },
            { id: 11, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788574/unnamed_1_nrxian.webp', category: 'rooms', alt: 'Luxury Bedroom' },
            { id: 12, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767799551/2025-01-11_11_bxvwdx.webp', category: 'rooms', alt: 'Attached Bathroom' },
            { id: 13, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788574/2025-01-11_5_vjt9sd.webp', category: 'rooms', alt: 'Suite Interior' },
            { id: 14, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788573/unnamed_amkvmd.webp', category: 'rooms', alt: 'Suite Interior' },
            { id: 15, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788260/WhatsApp_Image_2026-01-06_at_3.28.20_PM_hwpjmr.jpg', category: 'rooms', alt: 'Reception Room' },
            { id: 16, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788256/WhatsApp_Image_2026-01-06_at_3.28.22_PM_tbfkdb.jpg', category: 'rooms', alt: 'Suite Interior' },
            { id: 17, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788255/WhatsApp_Image_2026-01-06_at_3.28.21_PM_mjbcxy.jpg', category: 'rooms', alt: 'Luxury Room' },
            { id: 18, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787118/WhatsApp_Image_2026-01-06_at_3.31.40_PM_2_oekb7t.jpg', category: 'rooms', alt: 'Luxury Room' },
            { id: 19, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787096/WhatsApp_Image_2026-01-06_at_3.31.40_PM_1_j3wobp.jpg', category: 'rooms', alt: 'Luxury Room & TV Setup' },
            { id: 20, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787094/WhatsApp_Image_2026-01-06_at_3.31.41_PM_iqwwru.jpg', category: 'rooms', alt: 'Luxury Room' },

            { id: 21, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787740/WhatsApp_Image_2026-01-06_at_3.28.23_PM_rbni4c.jpg', category: 'nature', alt: 'Balcony View' },

            { id: 22, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788577/2025-01-11_1_cglfmh.webp', category: 'night', alt: 'Night View' },
            { id: 23, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788576/2024-10-18_1_nduue3.webp', category: 'night', alt: 'Bonfire Night' },
            { id: 24, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788575/2024-10-18_nfquvs.webp', category: 'night', alt: 'Bonfire Night' },
            { id: 25, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767790530/2024-10-18_3_rpeup7.webp', category: 'night', alt: 'Bonfire Night' },
            { id: 26, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767790530/2025-01-11_10_hg0y4w.webp', category: 'night', alt: 'Bonfire Night' },
            { id: 27, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767790530/campfire-kuruva-wayanad-01_ixkeso.webp', category: 'night', alt: 'Bonfire Night' },
            { id: 28, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767790530/2025-01-11_8_hfkarg.webp', category: 'night', alt: 'Bonfire Night' },
            { id: 29, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767790531/2024-10-18_4_ur45ds.webp', category: 'night', alt: 'Bonfire Night' },
            { id: 30, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767790531/2025-01-11_9_bksf2y.webp', category: 'night', alt: 'Bonfire Night' },

        ],
        bannerVideo: 'https://player.vimeo.com/external/371433846.sd.mp4?s=2e4c6e8d3dadad39c5bc5d055e5b7f4f15b0a66a&profile_id=164&oauth2_token_id=57447761',
    };

    // Gallery data for Mountain View Resort
    const unnathiImages = {
        all: [
            // night
            { id: 1, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814211/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-12_l7z4a9.jpg', category: 'night', alt: 'Starry Night' },
            { id: 2, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814210/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-3_jy1jmw.jpg', category: 'night', alt: 'Northern Lights' },
            { id: 3, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814210/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-9_ong2li.jpg', category: 'night', alt: 'Northern Lights' },
            { id: 4, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814209/blue-bell-luxury-homesta-in-madikeri-bc-13056623-0_q3xs1b.jpg', category: 'night', alt: 'Northern Lights' },
            { id: 5, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814208/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-33_h0sia9.jpg', category: 'night', alt: 'Tree Lights' },

            // rooms
            { id: 6, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814211/47e0a8ab-c89d-4869-9d2a-7b870f4b69c9_7_koyhog.jpg', category: 'rooms', alt: 'Mountain View Room' },
            { id: 7, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814209/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-17_blqdbf.jpg', category: 'rooms', alt: 'Mountain View Room' },
            { id: 8, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814207/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-21_uvbbvr.jpg', category: 'rooms', alt: 'Mountain View Room' },
            { id: 9, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814207/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-18_tldisa.jpg', category: 'rooms', alt: 'Mountain View Room' },
            { id: 10, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814206/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-22_vpjd8d.jpg', category: 'rooms', alt: 'Mountain View Room' },
            { id: 11, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814206/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-29_ormrnq.jpg', category: 'rooms', alt: 'Luxury Suite' },
            { id: 12, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814204/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-51_ju68yq.jpg', category: 'rooms', alt: 'Fireplace Room' },

            // pool
            { id: 13, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814213/WhatsApp_Image_2026-01-06_at_3.33.12_PM_1_uosxcx.jpg', category: 'pool', alt: 'Swimming Pool' },
            { id: 14, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814205/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-53_nyfaly.jpg', category: 'pool', alt: 'Swimming Pool' },

            // view (empty src kept)
            { id: 15, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814208/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-28_wlnccc.jpg', category: 'view', alt: 'Nature View' },
            { id: 16, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814210/WhatsApp_Image_2026-01-06_at_3.33.12_PM_dfzsht.jpg', category: '', alt: 'Parking Area' },
            { id: 17, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814209/WhatsApp_Image_2026-01-06_at_3.33.12_PM_2_vpnouh.jpg', category: '', alt: 'Cycle' },
            { id: 18, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814206/WhatsApp_Image_2026-01-06_at_3.33.13_PM_fxdmgf.jpg', category: '', alt: 'Workout Area' },
            
            // nature
            { id: 19, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814208/WhatsApp_Image_2026-01-06_at_3.33.13_PM_1_qf79k1.jpg', category: 'nature', alt: 'Mountain Trail' },
            { id: 20, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814211/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-2_xnpmkg.jpg', category: 'nature', alt: 'Alpine Forest' },
            { id: 21, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814205/WhatsApp_Image_2026-01-06_at_3.33.13_PM_2_gjm64w.jpg', category: 'nature', alt: 'Mountain Lake' },
            
            { id: 22, src: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814206/WhatsApp_Image_2026-01-06_at_3.33.13_PM_3_baadly.jpg', category: '', alt: 'Coorg Product' },
        ],
        // bannerVideo: 'https://youtu.be/s2UDJHlP-wQ?si=sR-pTTDbSprx1e5c',
    };

    const categories = [
        { id: 'all', label: 'All Photos' },
        { id: 'rooms', label: 'Rooms & Suites' },
        { id: 'garden', label: resort.id === 'unnathi' ? 'Garden' : 'Landscape' },
        { id: 'pool', label: 'Swimming Pool' },
        { id: 'nature', label: 'Nature' },
        { id: 'night', label: 'Night Views' },
        { id: 'view', label: resort.id === 'mountain-view' ? 'Mountain Views' : 'Views' },
    ];

    const galleryData = resort.id === 'unnathi' ? unnathiImages : mountainViewImages;
    const filteredImages = activeCategory === 'all'
        ? galleryData.all
        : galleryData.all.filter(img => img.category === activeCategory);

    const navigateImage = (direction) => {
        const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
        let nextIndex;

        if (direction === 'next') {
            nextIndex = (currentIndex + 1) % filteredImages.length;
        } else {
            nextIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
        }

        setSelectedImage(filteredImages[nextIndex]);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section with Optimized Video Loading */}
            <div className="relative h-[60vh] overflow-hidden">
                {/* Layer 1: High-quality poster image (instantly visible) */}
                <img
                    src={posterImageUrl}
                    alt="Gallery Banner"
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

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
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center text-white max-w-4xl px-6"
                    >
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Gallery</h1>
                        <p className="text-xl md:text-2xl">Visual Journey through {resort.name}</p>
                    </motion.div>
                </div>
            </div>

            {/* Categories */}
            <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b">
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="container mx-auto px-6 py-4"
                >
                    <div className="flex flex-wrap gap-2 justify-center">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === category.id
                                    ? `${resort.themeColor} text-white`
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    } hover:scale-105 active:scale-95`}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Gallery Grid */}
            <div className="container mx-auto px-6 py-12">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-center mb-8"
                >
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {activeCategory === 'all' ? 'All Photos' : categories.find(c => c.id === activeCategory)?.label}
                    </h2>
                    <p className="text-gray-600">{filteredImages.length} photos</p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredImages.map((image, index) => (
                        <motion.div
                            key={image.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{ scale: 1.05 }}
                            className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
                            onClick={() => setSelectedImage(image)}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                <span className="text-white text-sm font-medium">{image.alt}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredImages.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <p className="text-gray-500 text-lg">No images found for this category.</p>
                    </motion.div>
                )}
            </div>

            {/* Image Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-4 right-4 text-white p-2 bg-black/20 hover:bg-white/10 rounded-full backdrop-blur-sm z-50 hover:scale-110 transition-transform"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImage(null);
                            }}
                        >
                            <X size={24} className="md:w-8 md:h-8" />
                        </button>

                        <button
                            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-white p-2 md:p-3 bg-black/20 hover:bg-white/10 rounded-full backdrop-blur-sm transition-all hover:scale-110"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigateImage('prev');
                            }}
                        >
                            <ChevronLeft size={24} className="md:w-8 md:h-8" />
                        </button>

                        <button
                            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-white p-2 md:p-3 bg-black/20 hover:bg-white/10 rounded-full backdrop-blur-sm transition-all hover:scale-110"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigateImage('next');
                            }}
                        >
                            <ChevronRight size={24} className="md:w-8 md:h-8" />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="relative max-w-4xl max-h-[80vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage.src}
                                alt={selectedImage.alt}
                                className="w-full h-full object-contain max-h-[70vh] rounded-lg"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                                <p className="text-white text-lg">{selectedImage.alt}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Gallery;