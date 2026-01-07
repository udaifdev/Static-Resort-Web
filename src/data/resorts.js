import { Shield, MapPin, Wifi, Coffee, Utensils, Waves, Mountain, Camera, Phone, Mail } from 'lucide-react';


export const resorts = [
    {
        id: 'unnathi',
        name: 'Unnathi Resort',
        slug: 'unnathi-resort',
        themeColor: 'bg-emerald-600',
        logo: '/logos/unnathi.jpeg',
        heroVideo: 'https://res.cloudinary.com/do17o5p4y/video/upload/v1767783134/unna_qb9w6i.mp4',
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
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767817075/d65a2afc-9bc2-41f9-8dde-c3b30332d3ba_k1khce.avif',
                features: ['King Bed', 'Garden View', 'AC']
            },
            {
                id: 2,
                name: 'Family Suite',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814209/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-17_blqdbf.jpg',
                features: ['2 Queen Beds', 'Balcony', 'AC']
            },
            {
                id: 3,
                name: 'Premium Villa',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814207/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-21_uvbbvr.jpg',
                features: ['Private Garden', 'Jacuzzi', 'Kitchenette']
            },
            {
                id: 4,
                name: 'Standard Room',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814206/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-29_ormrnq.jpg',
                features: ['Queen Bed', 'Forest View', 'AC']
            },
            {
                id: 5,
                name: 'Luxury Suite',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767814206/photo-blue-bell-luxury-homestay-coorg-guest-house-madikeri-22_vpjd8d.jpg',
                features: ['King Bed', 'Private Balcony', 'Minibar']
            }
        ]
    },
    {
        id: 'mountain-view',
        name: 'Mountain View Resort',
        slug: 'mountain-view-resort',
        themeColor: 'bg-blue-600',
        logo: '/logos/mountain.jpeg',
        heroVideo: 'https://res.cloudinary.com/do17o5p4y/video/upload/v1767783088/mount_cwh7ld.mp4',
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
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787094/WhatsApp_Image_2026-01-06_at_3.31.42_PM_1_vgfeck.jpg',
                features: ['King Bed', 'Mountain View', 'Jacuzzi']
            },
            {
                id: 2,
                name: 'Luxury Villa',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787099/WhatsApp_Image_2026-01-06_at_3.31.38_PM_gh5hmi.jpg',
                features: ['3 Bedrooms', 'Private Pool', 'Butler Service']
            },
            {
                id: 3,
                name: 'Executive Room',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787096/WhatsApp_Image_2026-01-06_at_3.31.40_PM_1_j3wobp.jpg',
                features: ['270° View', 'Fireplace', 'Private Deck']
            },
            {
                id: 4,
                name: 'Panoramic Suite',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767787118/WhatsApp_Image_2026-01-06_at_3.31.40_PM_2_oekb7t.jpg',
                features: ['King Bed', 'Work Desk', 'Coffee Maker']
            },
            {
                id: 5,
                name: 'Honeymoon Suite',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788256/WhatsApp_Image_2026-01-06_at_3.28.22_PM_tbfkdb.jpg',
                features: ['Romantic Decor', 'Champagne', 'Couple Spa']
            },
            {
                id: 6,
                name: 'Honeymoon Suite',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788574/unnamed_1_nrxian.webp',
                features: ['Romantic Decor', 'Champagne', 'Couple Spa']
            },
            {
                id: 7,
                name: 'Honeymoon Suite',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788575/2025-01-11_2_wugahz.webp',
                features: ['Romantic Decor', 'Champagne', 'Couple Spa']
            },
            {
                id: 7,
                name: 'Balcony Suite',
                image: 'https://res.cloudinary.com/do17o5p4y/image/upload/v1767788576/2024-10-18_1_nduue3.webp',
                 features: ['Romantic Decor', 'Champagne', 'Couple Spa']
            }
        ]
    }
];