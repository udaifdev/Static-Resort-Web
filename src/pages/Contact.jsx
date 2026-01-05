import React, { useState, useRef } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Play, Pause, Clock } from 'lucide-react';

const Contact = () => {
    const { resort } = useOutletContext();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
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
            details: ["+91 98765 43210", "+91 98765 43211"],
            description: "Call us for immediate assistance"
        },
        {
            icon: Mail,
            title: "Email",
            details: [`reservations@${resort.slug}.com`, `info@${resort.slug}.com`],
            description: "Email us for inquiries and bookings"
        },
        {
            icon: MapPin,
            title: "Location",
            details: [`${resort.name}`, "Kerala, India - 682030"],
            description: "Visit us at our beautiful resort"
        },
        {
            icon: Clock,
            title: "Working Hours",
            details: ["24/7 Reception", "9 AM - 8 PM Reservations"],
            description: "We're always here to help you"
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section with Video */}
            <div className="relative h-[60vh] overflow-hidden">
                <video
                    src='/videos/book.mp4'
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    {/* Fallback image if video doesn't load */}
                    <img
                        src="https://images.unsplash.com/photo-1558862107-d49f53328e5c?w=1600&auto=format&fit=crop&q=80"
                        alt="Contact Banner"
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
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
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
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                                    whileHover={{ y: -5 }}
                                    className={`p-6 rounded-2xl border ${resort.themeColor.replace('bg-', 'border-')} border-opacity-20 bg-white`}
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
                        <div className="bg-gray-100 rounded-2xl overflow-hidden h-64">
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                                <div className="text-center">
                                    <MapPin size={48} className="text-gray-400 mx-auto mb-4" />
                                    <p className="text-gray-600 font-medium">Map Location</p>
                                    <p className="text-gray-500 text-sm">Kerala, India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>

                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h3>
                                <p className="text-gray-600">Thank you for contacting us. We will get back to you shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:ring-2 ${resort.themeColor.replace('bg-', 'focus:ring-')} focus:border-transparent outline-none transition-all`}
                                        placeholder="John Doe"
                                    />
                                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:ring-2 ${resort.themeColor.replace('bg-', 'focus:ring-')} focus:border-transparent outline-none transition-all`}
                                        placeholder="john@example.com"
                                    />
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-lg border ${errors.message ? 'border-red-500' : 'border-gray-300'} focus:ring-2 ${resort.themeColor.replace('bg-', 'focus:ring-')} focus:border-transparent outline-none transition-all`}
                                        placeholder="How can we help you?"
                                    ></textarea>
                                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                                </div>

                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`w-full py-4 rounded-lg text-white font-bold text-lg transition-all ${resort.themeColor} hover:shadow-lg`}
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