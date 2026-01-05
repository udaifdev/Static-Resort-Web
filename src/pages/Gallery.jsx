import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const Gallery = () => {
    const { resort } = useOutletContext();
    const [selectedImage, setSelectedImage] = useState(null);
    const [activeCategory, setActiveCategory] = useState('all');
    const [videoPlaying, setVideoPlaying] = useState(true);

    // Gallery data for Unnathi Resort
    const unnathiImages = {
        all: [
            { id: 1, src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=60', category: 'rooms', alt: 'Luxury Room' },
            { id: 2, src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=60', category: 'garden', alt: 'Garden View' },
            { id: 3, src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=60', category: 'pool', alt: 'Swimming Pool' },
            { id: 4, src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=60', category: 'nature', alt: 'Forest Trail' },
            { id: 5, src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop&q=60', category: 'night', alt: 'Night View' },
            { id: 6, src: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&auto=format&fit=crop&q=60', category: 'rooms', alt: 'Suite Interior' },
            { id: 7, src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=60', category: 'nature', alt: 'Waterfall' },
            { id: 8, src: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&auto=format&fit=crop&q=60', category: 'view', alt: 'Mountain View' },
            { id: 9, src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=80', category: 'pool', alt: 'Infinity Pool' },
            { id: 10, src: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&auto=format&fit=crop&q=60', category: 'rooms', alt: 'Luxury Bathroom' },
            { id: 11, src: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800&auto=format&fit=crop&q=60', category: 'night', alt: 'Bonfire Night' },
            { id: 12, src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&auto=format&fit=crop&q=60', category: 'nature', alt: 'Lake View' },
        ],
        bannerVideo: 'https://player.vimeo.com/external/371433846.sd.mp4?s=2e4c6e8d3dadad39c5bc5d055e5b7f4f15b0a66a&profile_id=164&oauth2_token_id=57447761',
    };

    // Gallery data for Mountain View Resort
    const mountainViewImages = {
        all: [
            { id: 1, src: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&auto=format&fit=crop&q=60', category: 'rooms', alt: 'Mountain View Room' },
            { id: 2, src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&auto=format&fit=crop&q=60', category: 'view', alt: 'Peak View' },
            { id: 3, src: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&auto=format&fit=crop&q=60', category: 'view', alt: 'Panoramic View' },
            { id: 4, src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=60', category: 'nature', alt: 'Mountain Trail' },
            { id: 5, src: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&auto=format&fit=crop&q=60', category: 'night', alt: 'Starry Night' },
            { id: 6, src: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&auto=format&fit=crop&q=60', category: 'rooms', alt: 'Luxury Suite' },
            { id: 7, src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=80', category: 'nature', alt: 'Alpine Forest' },
            { id: 8, src: 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=800&auto=format&fit=crop&q=60', category: 'view', alt: 'Cloud View' },
            { id: 9, src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=60', category: 'night', alt: 'Northern Lights' },
            { id: 10, src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=60', category: 'rooms', alt: 'Fireplace Room' },
            { id: 11, src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&auto=format&fit=crop&q=60', category: 'nature', alt: 'Mountain Lake' },
            { id: 12, src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=60', category: 'view', alt: 'Sunset View' },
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
            {/* Hero Banner with Video */}
            <div className="relative h-[70vh] overflow-hidden">
                <div className="absolute inset-0">
                    <video
                        src="/videos/resort-banner.mp4"
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-center text-white"
                    >
                        <h1 className="text-4xl md:text-7xl font-bold mb-4">Gallery</h1>
                        <p className="text-xl md:text-2xl">Visual Journey through {resort.name}</p>
                    </motion.div>
                </div>
            </div>

            {/* Categories */}
            <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex flex-wrap gap-2 justify-center">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === category.id
                                    ? `${resort.themeColor} text-white`
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Gallery Grid */}
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredImages.map((image, index) => (
                        <motion.div
                            key={image.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            whileHover={{ scale: 1.05 }}
                            className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
                            onClick={() => setSelectedImage(image)}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                <span className="text-white text-sm font-medium">{image.alt}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredImages.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">No images found for this category.</p>
                    </div>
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
                            className="absolute top-4 right-4 text-white p-2 bg-black/20 hover:bg-white/10 rounded-full backdrop-blur-sm z-50"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImage(null);
                            }}
                        >
                            <X size={24} className="md:w-8 md:h-8" />
                        </button>

                        <button
                            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-white p-2 md:p-3 bg-black/20 hover:bg-white/10 rounded-full backdrop-blur-sm transition-all"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigateImage('prev');
                            }}
                        >
                            <ChevronLeft size={24} className="md:w-8 md:h-8" />
                        </button>

                        <button
                            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-white p-2 md:p-3 bg-black/20 hover:bg-white/10 rounded-full backdrop-blur-sm transition-all"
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
                                className="w-full h-full object-contain max-h-[70vh]"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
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