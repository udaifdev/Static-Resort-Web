import React, { useState, useRef, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';

const Contact = () => {
    const { resort } = useOutletContext();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const videoRef = useRef(null);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [videoError, setVideoError] = useState(false);

    // Optimized Cloudinary URLs
    const cloudinaryVideoUrl = "https://res.cloudinary.com/do17o5p4y/video/upload/q_auto:eco,f_auto,so_0.0/v1767783105/book_haglaz.mp4";
    const posterImageUrl = "https://images.unsplash.com/photo-1558862107-d49f53328e5c?w=1600&auto=format&fit=crop&q=80";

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

    const validate = () => {
        let tempErrors = {};
        if (!formData.name) tempErrors.name = "Name is required";
        if (!formData.email) {
            tempErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            tempErrors.email = "Email is invalid";
        }
        if (!formData.message) tempErrors.message = "Message is required";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // Simulate submission
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 3000); // Reset after 3s
            setFormData({ name: '', email: '', message: '' });
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error for this field
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    const contactInfo = [
        {
            icon: Phone,
            title: "Phone",
            details: ["+91 831 099 6730", "+91 000 111 2222"],
            description: "Call us for immediate assistance"
        },
        {
            icon: Mail,
            title: "Email",
            details: [`coorgluxuryresort@gmail.com`, `sufiyanchuppi446@gmail.com`],
            description: "Email us for inquiries and bookings"
        },
        {
            icon: MapPin,
            title: "Location",
            details: [`${resort.name}`, "Kodagu-Coorg, Madikeri, Karnataka, India - 571201"],
            description: "Visit us at our beautiful resort"
        },
        {
            icon: Clock,
            title: "Working Hours",
            details: ["24/7 Reception", "11 AM to 11 AM Check-in/out"],
            description: "We're always here to help you"
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section with Optimized Video Loading */}
            <div className="relative h-[60vh] overflow-hidden">
                {/* Layer 1: High-quality poster image (instantly visible) */}
                <img
                    src={posterImageUrl}
                    alt="Contact Banner"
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
                                Get In Touch
                            </h1>
                            <p className="text-xl text-gray-200">
                                Connect with {resort.name} for an unforgettable experience
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Contact Content */}
            <div className="container mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
                    <div className={`h-1 w-20 mx-auto ${resort.themeColor} mb-6`} />
                    <p className="text-gray-600 max-w-xl mx-auto text-lg">
                        We'd love to hear from you. Send us a message and we'll reply as soon as possible.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Information */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            {contactInfo.map((info, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.3 + (index * 0.07) }}
                                    whileHover={{
                                        y: -5,
                                        transition: { duration: 0.2 }
                                    }}
                                    className={`p-6 rounded-2xl border ${resort.themeColor.replace('bg-', 'border-')} border-opacity-20 bg-white shadow-sm hover:shadow-md transition-all duration-300`}
                                >
                                    <div className={`w-12 h-12 ${resort.themeColor} rounded-full flex items-center justify-center mb-4`}>
                                        <info.icon className="text-white" size={24} />
                                    </div>
                                    <h4 className="font-bold text-gray-900 mb-2">{info.title}</h4>
                                    <div className="space-y-1 mb-2">
                                        {info.details.map((detail, idx) => (
                                            <p key={idx} className="text-gray-700 font-medium">{detail}</p>
                                        ))}
                                    </div>
                                    <p className="text-sm text-gray-500">{info.description}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Map Placeholder */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 }}
                            className="bg-gray-100 rounded-2xl overflow-hidden h-64 shadow-sm"
                        >
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                                <iframe
                                    title="Resort Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124455.63421388404!2d75.46399309999999!3d12.3916469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba482b1d65f9051%3A0x634741d26e2a1593!2sMadikeri%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1704556800000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>

                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200 }}
                                    className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4"
                                >
                                    <Send size={32} />
                                </motion.div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h3>
                                <p className="text-gray-600">Thank you for contacting us. We will get back to you shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:ring-2 ${resort.themeColor.replace('bg-', 'focus:ring-')} focus:border-transparent outline-none transition-all hover:border-gray-400`}
                                        placeholder="John Doe"
                                    />
                                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:ring-2 ${resort.themeColor.replace('bg-', 'focus:ring-')} focus:border-transparent outline-none transition-all hover:border-gray-400`}
                                        placeholder="john@example.com"
                                    />
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.7 }}
                                >
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-lg border ${errors.message ? 'border-red-500' : 'border-gray-300'} focus:ring-2 ${resort.themeColor.replace('bg-', 'focus:ring-')} focus:border-transparent outline-none transition-all hover:border-gray-400`}
                                        placeholder="How can we help you?"
                                    ></textarea>
                                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                                </motion.div>

                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`w-full py-4 rounded-lg text-white font-bold text-lg transition-all ${resort.themeColor} hover:opacity-90 hover:shadow-lg active:scale-95`}
                                >
                                    Send Message
                                </motion.button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;