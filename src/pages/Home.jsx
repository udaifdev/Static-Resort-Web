import React, { useState, useEffect, useRef } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ContactModal from '../components/UI/ContactModal';
import { ArrowRight, Mountain, Coffee, Droplets, ChevronRight } from 'lucide-react';

const Home = () => {
    const { resort } = useOutletContext();
    const videoRef = useRef(null);
    const [showModal, setShowModal] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);

    useEffect(() => {
        // Show modal after a short delay on initial load
        const timer = setTimeout(() => {
            setShowModal(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);


    return (
        <>
            <ContactModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                resort={resort}
            />

            {/* Hero Section */}
            <section className="relative h-screen">
                <div className="absolute inset-0">
                    <video
                        key={resort.id}
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster={resort.heroPoster}
                        className="w-full h-full object-cover"
                    >
                        <source src={resort.heroVideo} type="video/mp4" />
                        {/* Fallback image if video doesn't load */}
                        <img
                            src={resort.heroPoster}
                            alt={resort.name}
                            className="w-full h-full object-cover"
                        />
                    </video>
                    <div className="absolute inset-0" />
                </div>

                <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-start text-white pt-40 md:pt-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <span className="inline-block py-2 px-4 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 backdrop-blur-sm text-sm font-medium mb-6 uppercase tracking-wider border border-emerald-400/30">
                            Welcome to Paradise
                        </span>
                        <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                            {resort.name}
                        </h1>
                        <p className="text-xl md:text-2xl text-emerald-100 mb-10 max-w-2xl leading-relaxed">
                            {resort.description}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                to="rooms"
                                className="px-8 py-4 rounded-full font-bold text-lg transition-all bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700 hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
                            >
                                View Rooms
                            </Link>
                            <Link
                                to="contact"
                                className="px-8 py-4 rounded-full font-bold text-lg bg-white text-emerald-700 hover:bg-emerald-50 transition-all hover:scale-105 shadow-lg hover:shadow-white/25 border border-emerald-200"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-emerald-300">
                    <div className="w-6 h-10 border-2 border-emerald-300/50 rounded-full flex justify-center p-1">
                        <div className="w-1 h-2 bg-emerald-300 rounded-full" />
                    </div>
                </div>
            </section>

            {/* Coorg Section */}
            <section className="relative py-20 bg-gradient-to-b from-white to-emerald-50">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-800 font-medium">
                                <Mountain size={18} />
                                <span>DISCOVER COORG</span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                                Climb the hill...<br />
                                <span className="bg-gradient-to-r from-emerald-600 to-emerald-800 bg-clip-text text-transparent">
                                    Come to Coorg
                                </span>
                            </h2>

                            <p className="text-gray-700 leading-relaxed text-lg">
                                Situated at a southern fringe of the state of Karnataka, sharing a border with the hilly
                                districts of Kerala, Coorg (now re-named Kodagu) is renowned for its mist draped
                                mountains and its lush coffee and spice plantations.
                            </p>

                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl">
                                    <div className="p-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg">
                                        <Coffee className="text-white" size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-emerald-800">Coffee Plantations</p>
                                        <p className="text-sm text-emerald-600">Lush greenery</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl">
                                    <div className="p-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg">
                                        <Droplets className="text-white" size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-emerald-800">3000 mm Rainfall</p>
                                        <p className="text-sm text-emerald-600">Annual average</p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-gray-700 leading-relaxed mt-6">
                                It normally receives an annual rainfall of 3000 mm spread over 6 months from the southwest
                                monsoons during June to September, supplemented by cyclonic rains from the east between
                                November to December. The river Kaveri originates in the hills of Coorg...
                            </p>

                            <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-full font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all mt-4 group">
                                Read More
                                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://static.meraevents.com/content/dashboard/tinymce/uploads/40796570-731006097231930-7863738326136651776-n1558078643.jpg"
                                    alt="Coorg Mountains"
                                    className="w-full h-[500px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <div className="text-2xl font-bold mb-2">Experience Coorg</div>
                                    <p className="text-emerald-100">Where nature meets luxury</p>
                                </div>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-emerald-300 to-emerald-400 rounded-full blur-xl opacity-30" />
                            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full blur-xl opacity-30" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Enhanced Amenities Preview with Carousel */}
            <section className="py-20 bg-gradient-to-b from-emerald-50 to-white overflow-hidden">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-block py-2 px-4 rounded-full bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-800 font-medium mb-4">
                            PREMIUM FACILITIES
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">World Class Amenities</h2>
                        <div className="h-1 w-20 mx-auto bg-gradient-to-r from-emerald-400 to-emerald-600" />
                        <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
                            Experience luxury and comfort with our premium facilities designed to make your stay unforgettable
                        </p>
                    </motion.div>

                    {/* Desktop Grid View */}
                    <div className="hidden md:grid grid-cols-4 gap-6 mb-12">
                        {resort.amenities.map((amenity, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30, rotateY: -10 }}
                                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{
                                    y: -15,
                                    scale: 1.05,
                                    rotateY: 5,
                                    transition: { duration: 0.3 }
                                }}
                                className="relative p-8 rounded-2xl bg-white text-center hover:shadow-2xl transition-all shadow-xl border border-emerald-100 group overflow-hidden"
                            >
                                {/* Animated Background Effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Floating Animation Container */}
                                <motion.div
                                    animate={{
                                        y: [0, -10, 0],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: idx * 0.2
                                    }}
                                    className="relative z-10"
                                >
                                    <div className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6 text-white bg-gradient-to-r from-emerald-500 to-emerald-600 group-hover:from-emerald-600 group-hover:to-emerald-700 shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-300">
                                        <amenity.icon size={36} />
                                    </div>
                                </motion.div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{amenity.label}</h3>
                                <p className="text-gray-600 text-sm mb-4 relative z-10">
                                    Enjoy premium {amenity.label.toLowerCase()} services throughout your stay
                                </p>

                                {/* Animated Underline */}
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "40px" }}
                                    transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="h-0.5 bg-gradient-to-r from-emerald-400 to-emerald-600 mx-auto mt-4"
                                />

                                {/* Hover Effect Indicator */}
                                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-600 group-hover:w-24 transition-all duration-500" />
                            </motion.div>
                        ))}
                    </div>

                    {/* Mobile Carousel */}
                    <div className="md:hidden relative">
                        <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 -mx-6 px-6">
                            {resort.amenities.map((amenity, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex-shrink-0 w-64 mx-2 snap-center"
                                >
                                    <div className="p-8 rounded-2xl bg-white text-center shadow-xl border border-emerald-100 h-full">
                                        <motion.div
                                            animate={{
                                                y: [0, -8, 0],
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }}
                                        >
                                            <div className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6 text-white bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-lg">
                                                <amenity.icon size={36} />
                                            </div>
                                        </motion.div>

                                        <h3 className="text-xl font-bold text-gray-900 mb-3">{amenity.label}</h3>
                                        <p className="text-gray-600 text-sm">
                                            Premium service available 24/7
                                        </p>

                                        <div className="flex justify-center mt-4">
                                            {[...Array(4)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
                                                    className="w-1 h-1 bg-emerald-400 rounded-full mx-1"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Carousel Navigation Dots */}
                        <div className="flex justify-center mt-6 space-x-2">
                            {resort.amenities.map((_, idx) => (
                                <motion.button
                                    key={idx}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.3, delay: 0.5 + idx * 0.1 }}
                                    className="w-2 h-2 rounded-full bg-emerald-300 hover:bg-emerald-500 transition-colors"
                                    aria-label={`Go to slide ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </div>



                    {/* Stats Counter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        viewport={{ once: true }}
                        className="mt-20 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 text-white"
                    >
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { number: "100%", label: "Guest Satisfaction" },
                                { number: "24/7", label: "Service Availability" },
                                { number: "50+", label: "Amenities" },
                                { number: "5★", label: "Quality Rating" },
                            ].map((stat, idx) => (
                                <div key={idx} className="text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{ duration: 0.5, delay: 0.9 + idx * 0.2 }}
                                        viewport={{ once: true }}
                                        className="text-3xl md:text-4xl font-bold mb-2"
                                    >
                                        {stat.number}
                                    </motion.div>
                                    <div className="text-emerald-100">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Room Preview */}
            <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">Luxurious Accommodations</h2>
                            <div className="h-1 w-20 bg-gradient-to-r from-emerald-400 to-emerald-600" />
                        </div>
                        <Link
                            to="rooms"
                            className="hidden md:flex items-center gap-2 font-semibold text-emerald-700 hover:text-emerald-800 transition-colors group"
                        >
                            View All Rooms
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {resort.rooms.slice(0, 2).map((room, index) => (
                            <motion.div
                                key={room.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -10 }}
                                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-emerald-100"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={room.image}
                                        alt={room.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm">
                                        {room.price}
                                    </div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{room.name}</h3>
                                    <div className="flex gap-3 mb-6">
                                        {room.features.slice(0, 2).map((f, i) => (
                                            <span key={i} className="text-sm text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                                                {f}
                                            </span>
                                        ))}
                                    </div>
                                    <Link
                                        to="rooms"
                                        className="w-full block text-center py-3 rounded-lg font-bold transition-all bg-gradient-to-r from-emerald-50 to-white text-emerald-700 border-2 border-emerald-200 hover:border-emerald-300 hover:from-emerald-100 hover:to-white hover:scale-[1.02]"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Link
                            to="rooms"
                            className="inline-flex items-center gap-2 font-semibold text-emerald-700 hover:text-emerald-800 transition-colors group px-6 py-3 bg-emerald-50 rounded-full"
                        >
                            View All Rooms
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-emerald-900 to-emerald-800">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Ready for an Unforgettable Experience?
                        </h2>
                        <p className="text-emerald-100 text-lg mb-8">
                            Book your stay now and immerse yourself in the beauty of Coorg with premium amenities and exceptional service.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="rooms"
                                className="px-8 py-4 rounded-full font-bold text-lg bg-white text-emerald-700 hover:bg-emerald-50 transition-all hover:scale-105 shadow-lg"
                            >
                                Book Your Stay
                            </Link>
                            <Link
                                to="contact"
                                className="px-8 py-4 rounded-full font-bold text-lg bg-transparent text-white border-2 border-emerald-300 hover:bg-emerald-700/30 transition-all hover:scale-105"
                            >
                                Get in Touch
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Home;