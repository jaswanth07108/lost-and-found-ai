/**
 * Initial Mock Dataset for Lost & Found AI
 * Realistic items from IIIT Allahabad Campus, Hostels, and Canteens
 */

export const INITIAL_ITEMS = [
  {
    id: 'LF-2026-101',
    type: 'FOUND', // 'FOUND' or 'LOST'
    title: 'boAt Airdopes 141 Wireless Earbuds (Black Case)',
    description: 'Found black wireless earbud charging case on Reading Table #4 in Central Library. Has minor scratch on top lid.',
    categoryKey: 'ELECTRONICS',
    categoryName: 'Electronics & Gadgets',
    location: 'Central Library, IIIT Allahabad',
    dateReported: '2026-08-20T18:30:00+05:30',
    status: 'ACTIVE', // 'ACTIVE', 'CLAIMED', 'RECOVERED'
    contactName: 'Rahul Verma (Librarian Desk)',
    contactPhone: '+91 98765 43210',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
    securityQuestion: 'What is written on the sticker inside the charging case lid?',
    views: 45,
    upvotes: 14
  },
  {
    id: 'LF-2026-102',
    type: 'FOUND',
    title: 'IIIT Allahabad Student ID Card (B.Tech ECE)',
    description: 'Found student ID card near Hostel 3 Canteen seating area. Name starts with "A...". Kept safely with canteen manager.',
    categoryKey: 'ID_CARDS',
    categoryName: 'ID Cards & College Passes',
    location: 'Hostel 3 Canteen, Jhalwa',
    dateReported: '2026-08-20T17:15:00+05:30',
    status: 'ACTIVE',
    contactName: 'Canteen Manager Suresh',
    contactPhone: '+91 98123 45678',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
    securityQuestion: 'What is the complete Roll Number printed on the card?',
    views: 89,
    upvotes: 28
  },
  {
    id: 'LF-2026-103',
    type: 'FOUND',
    title: 'Honda Scooter Key with Red Deadpool Keychain',
    description: 'Single Honda ignition key attached to a red rubber superhero keychain found near Computer Centre Parking Lot.',
    categoryKey: 'KEYS',
    categoryName: 'Keys & Keychains',
    location: 'CC3 Parking Lot, Campus',
    dateReported: '2026-08-20T15:00:00+05:30',
    status: 'ACTIVE',
    contactName: 'Security Guard Ram Singh',
    contactPhone: '+91 97654 32109',
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80',
    securityQuestion: 'Is there a small brass ring attached next to the superhero tag?',
    views: 32,
    upvotes: 9
  },
  {
    id: 'LF-2026-104',
    type: 'LOST',
    title: 'Spiral Bound Data Structures & Algorithms Class Notebook',
    description: 'Lost my blue spiral class notebook containing complete DSA lab notes and upcoming exam diagrams. Left in LH-2 bench row 3.',
    categoryKey: 'BOOKS',
    categoryName: 'Notebooks & Textbooks',
    location: 'Lecture Hall 2 (LH-2)',
    dateReported: '2026-08-20T12:00:00+05:30',
    status: 'ACTIVE',
    contactName: 'Sneha Patel (2nd Year B.Tech)',
    contactPhone: '+91 99887 76655',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    securityQuestion: 'What color pen is used on the first cover page title?',
    views: 61,
    upvotes: 19
  },
  {
    id: 'LF-2026-105',
    type: 'FOUND',
    title: 'Fastrack Men Black Digital Watch',
    description: 'Found digital wrist watch with black strap on the bench near Basketball Court.',
    categoryKey: 'PERSONAL',
    categoryName: 'Watches, Glasses & Accessories',
    location: 'Campus Sports Complex',
    dateReported: '2026-08-19T20:00:00+05:30',
    status: 'RECOVERED',
    contactName: 'Vikram (Sports Secretary)',
    contactPhone: '+91 91234 56789',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    securityQuestion: 'What time was displayed on the watch screen when found?',
    views: 110,
    upvotes: 35
  }
];
