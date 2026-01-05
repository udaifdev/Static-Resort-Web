import { Shield, MapPin, Wifi, Coffee, Utensils, Waves, Mountain, Camera, Phone, Mail } from 'lucide-react';


export const resorts = [
    {
        id: 'unnathi',
        name: 'Unnathi Resort',
        slug: 'unnathi-resort',
        themeColor: 'bg-emerald-600',
        logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        heroVideo: '/videos/unna.mp4',
        heroPoster: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1600&auto=format&fit=crop&q=80',
        description: 'Experience the serenity of nature at Unnathi Resort. Nestled in lush greenery, we offer a perfect escape for relaxation and rejuvenation.',
        amenities: [
            { icon: Wifi, label: 'Free Wi-Fi' },
            { icon: Coffee, label: 'Breakfast' },
            { icon: Waves, label: 'Swimming Pool' },
            { icon: Mountain, label: 'Nature Walks' },
        ],
        rooms: [
            {
                id: 1,
                name: 'Deluxe Cottage',
                image: 'https://indoasia-hotels.com/assets/img/Deluxe-Cottage.jpg',
                price: '₹4,500 / Night',
                features: ['King Bed', 'Garden View', 'AC']
            },
            {
                id: 2,
                name: 'Family Suite',
                image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&auto=format&fit=crop&q=60',
                price: '₹7,500 / Night',
                features: ['2 Queen Beds', 'Balcony', 'AC']
            },
            {
                id: 3,
                name: 'Premium Villa',
                image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&auto=format&fit=crop&q=60',
                price: '₹10,000 / Night',
                features: ['Private Garden', 'Jacuzzi', 'Kitchenette']
            },
            {
                id: 4,
                name: 'Standard Room',
                image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&auto=format&fit=crop&q=60',
                price: '₹3,200 / Night',
                features: ['Queen Bed', 'Forest View', 'AC']
            },
            {
                id: 5,
                name: 'Luxury Suite',
                image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&auto=format&fit=crop&q=60',
                price: '₹9,500 / Night',
                features: ['King Bed', 'Private Balcony', 'Minibar']
            }
        ]
    },
    {
        id: 'mountain-view',
        name: 'Mountain View Resort',
        slug: 'mountain-view-resort',
        themeColor: 'bg-blue-600',
        logo: 'https://images.unsplash.com/photo-1516214104703-d870798883c5?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        heroVideo: '/videos/mount.mp4',
        heroPoster: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&auto=format&fit=crop&q=80',
        description: 'Breathtaking views and luxury combine at Mountain View Resort. Wake up to the sight of misty peaks and enjoy world-class hospitality.',
        amenities: [
            { icon: Wifi, label: 'Free Wi-Fi' },
            { icon: Utensils, label: 'Fine Dining' },
            { icon: Camera, label: 'Scenic Spots' },
            { icon: Shield, label: '24/7 Security' },
        ],
        rooms: [
            {
                id: 1,
                name: 'Mountain View Suite',
                image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&auto=format&fit=crop&q=60',
                price: '₹6,000 / Night',
                features: ['King Bed', 'Mountain View', 'Jacuzzi']
            },
            {
                id: 2,
                name: 'Luxury Villa',
                image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=60',
                price: '₹12,000 / Night',
                features: ['3 Bedrooms', 'Private Pool', 'Butler Service']
            },
            {
                id: 3,
                name: 'Panoramic Suite',
                image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&auto=format&fit=crop&q=60',
                price: '₹8,500 / Night',
                features: ['270° View', 'Fireplace', 'Private Deck']
            },
            {
                id: 4,
                name: 'Executive Room',
                image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&auto=format&fit=crop&q=60',
                price: '₹5,200 / Night',
                features: ['King Bed', 'Work Desk', 'Coffee Maker']
            },
            {
                id: 5,
                name: 'Honeymoon Suite',
                image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=60',
                price: '₹9,800 / Night',
                features: ['Romantic Decor', 'Champagne', 'Couple Spa']
            }
        ]
    }
];