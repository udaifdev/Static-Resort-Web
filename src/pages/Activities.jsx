import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mountain, Waves, Flame, Gamepad2, TreePine, Music, Users, Camera, Trophy, Bike, Bird } from 'lucide-react';

const Activities = () => {
    const { resort } = useOutletContext();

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
            image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=800&auto=format&fit=crop&q=60",
            color: "bg-blue-500"
        },
        {
            id: 3,
            title: "Camp Fire",
            icon: Flame,
            description: "Evening campfire sessions with storytelling and marshmallow roasting.",
            image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&auto=format&fit=crop&q=60",
            color: "bg-red-500"
        },
        {
            id: 4,
            title: "Indoor Games",
            icon: Gamepad2,
            description: "Board games, table tennis, carrom, and chess in our games room.",
            image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&auto=format&fit=crop&q=60",
            color: "bg-purple-500"
        },
        {
            id: 5,
            title: "Outdoor Games",
            icon: Trophy,
            description: "Volleyball, badminton, archery, and more in our sports arena.",
            image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=60",
            color: "bg-green-500"
        },
        {
            id: 6,
            title: "Nature Walk",
            icon: TreePine,
            description: "Guided morning walks through our private forest trails.",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=60",
            color: "bg-emerald-500"
        },
        {
            id: 7,
            title: "Bonfire + Music",
            icon: Music,
            description: "Live music sessions around bonfire under the starry sky.",
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=60",
            color: "bg-amber-500"
        },
        {
            id: 8,
            title: "Kids Play Area",
            icon: Users,
            description: "Safe and fun playground with swings, slides, and supervised activities.",
            image: "https://images.unsplash.com/photo-1516876437184-593fda40c7ce?w=800&auto=format&fit=crop&q=60",
            color: "bg-pink-500"
        },
        {
            id: 9,
            title: "Photography Spots",
            icon: Camera,
            description: "Designated scenic spots perfect for capturing memorable moments.",
            image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop&q=60",
            color: "bg-gray-500"
        },
        {
            id: 11,
            title: "Bird Watching",
            icon: Bird,
            description: "Spot exotic birds in their natural habitat with expert guides.",
            image: "https://images.unsplash.com/photo-1414016642750-7fdd78dc33d9?w=800&auto=format&fit=crop&q=60",
            color: "bg-indigo-500"
        },
        {
            id: 12,
            title: "Cycling",
            icon: Bike,
            description: "Mountain biking through adventurous trails with rental bikes available.",
            image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800&auto=format&fit=crop&q=60",
            color: "bg-cyan-500"
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Banner with Title Overlay */}
            <div className="relative h-96 overflow-hidden">
                <video
                    src="/videos/cycling.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
                <div className="absolute inset-0 flex items-center">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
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
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Endless Entertainment Awaits
                    </h2>
                    <div className={`h-1 w-20 mx-auto ${resort.themeColor}`} />
                    <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
                        From adventurous treks to relaxing yoga sessions, we offer a wide range of activities
                        for guests of all ages. Each experience is designed to create lasting memories.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {activities.map((activity, index) => (
                        <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                transition: { duration: 0.2 }
                            }}
                            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
                        >
                            {/* Activity Image */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={activity.image}
                                    alt={activity.title}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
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
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-20 bg-gradient-to-r from-gray-50 to-white p-8 rounded-2xl border border-gray-200"
                >
                    <div className="max-w-3xl mx-auto text-center">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            Plan Your Adventure
                        </h3>
                        <p className="text-gray-600 mb-6">
                            All activities are included in your stay. Some activities require prior booking.
                            Our activity desk is open daily from 7 AM to 9 PM to assist with scheduling.
                        </p>
                        <div className={`inline-block px-6 py-3 ${resort.themeColor} text-white rounded-full font-semibold hover:bg-opacity-90 transition-colors`}>
                            Schedule Activities at Front Desk
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Activities;