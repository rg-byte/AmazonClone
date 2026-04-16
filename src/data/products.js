export const products = [
  // Electronics
  { id: 1, name: "Lenovo USB Keyboard", category: "electronics", price: 849, originalPrice: 1299, rating: 4.3, reviews: 2847, img: "/lenovokey.jpg", badge: "Best Seller", description: "Full-size USB keyboard with comfortable key travel, spill-resistant design, and quiet keystrokes. Compatible with Windows and Linux.", specs: ["USB Connectivity", "Full-size layout", "Spill resistant", "Plug & Play"] },
  { id: 2, name: "Bluetooth Speaker with RGB", category: "electronics", price: 1299, originalPrice: 2499, rating: 4.5, reviews: 5632, img: "/speaker.jpg", badge: "Deal of the Day", description: "Portable Bluetooth speaker with stunning RGB lighting, 360° surround sound, and 10-hour battery life.", specs: ["Bluetooth 5.0", "10hr battery", "RGB LED", "IPX5 Waterproof"] },
  { id: 3, name: "Skullcandy Wireless Earbuds", category: "electronics", price: 2499, originalPrice: 4999, rating: 4.4, reviews: 3211, img: "/buds.webp", badge: "50% Off", description: "True wireless earbuds with active noise cancellation, 40hr total battery, and a unique bottle-shaped charging case.", specs: ["ANC", "40hr battery", "IPX4", "Bluetooth 5.2"] },
  { id: 4, name: "Mechanical Gaming Keyboard", category: "electronics", price: 3499, originalPrice: 5999, rating: 4.6, reviews: 1894, img: "/key.jpg", badge: "Gaming", description: "Tactile mechanical keyboard with RGB backlight, anti-ghosting, and durable blue switches for gaming and typing.", specs: ["Blue Switches", "RGB Backlight", "Anti-ghosting", "USB-C"] },
  // Fashion
  { id: 5, name: "Red Tape Sneakers", category: "fashion", price: 1799, originalPrice: 2999, rating: 4.2, reviews: 4521, img: "/snk.jpg", badge: "Trending", description: "Stylish low-top sneakers with premium faux-leather upper, cushioned insole, and durable rubber outsole.", specs: ["Faux Leather", "Rubber Sole", "Lace-up closure", "Available in 6-10"] },
  { id: 6, name: "Urban Street Sneakers", category: "fashion", price: 1299, originalPrice: 1999, rating: 4.0, reviews: 2103, img: "/snk1.jpg", badge: "New", description: "Multi-color chunky sole sneakers perfect for casual wear. Lightweight with breathable mesh upper.", specs: ["Mesh Upper", "Chunky Sole", "Lightweight", "Unisex"] },
  { id: 7, name: "Women's Embellished Sandals", category: "fashion", price: 799, originalPrice: 1499, rating: 4.1, reviews: 1876, img: "/img.jpeg", badge: "Women's Pick", description: "Elegant block heel sandals with rhinestone embellishments. Perfect for festive occasions and casual outings.", specs: ["Block Heel", "Rhinestone detail", "Cushioned footbed", "Sizes 3-8"] },
  // Books
  { id: 8, name: "The Alchemist - Paulo Coelho", category: "books", price: 199, originalPrice: 350, rating: 4.8, reviews: 98432, img: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg", badge: "Classic", description: "A timeless masterpiece about following your dreams. Santiago's journey across the desert teaches lessons about life, destiny, and the universe.", specs: ["Paperback", "208 pages", "English", "HarperOne"] },
  { id: 9, name: "Atomic Habits - James Clear", category: "books", price: 349, originalPrice: 599, rating: 4.7, reviews: 54231, img: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg", badge: "Self Help #1", description: "Proven framework for building good habits and breaking bad ones. The most comprehensive guide to habit formation.", specs: ["Paperback", "320 pages", "English", "Penguin"] },
  { id: 10, name: "Ikigai - Hector Garcia", category: "books", price: 179, originalPrice: 299, rating: 4.5, reviews: 32109, img: "https://m.media-amazon.com/images/I/81bGKUa1e0L.jpg", badge: "Bestseller", description: "The Japanese secret to a long and happy life. Discover your reason for being through the ancient concept of ikigai.", specs: ["Paperback", "194 pages", "English", "Penguin Life"] },
];

export const categories = [
  { id: "all", label: "All Categories" },
  { id: "electronics", label: "Electronics" },
  { id: "fashion", label: "Fashion" },
  { id: "books", label: "Books" },
];

export const heroDeals = [
  { title: "Prime Day Deals", subtitle: "50-80% off on Fashion", cta: "Shop Now", bg: "linear-gradient(135deg, #131921 0%, #232f3e 100%)" },
  { title: "Electronics Sale", subtitle: "Up to 60% off on Gadgets", cta: "Explore Deals", bg: "linear-gradient(135deg, #1a3a4a 0%, #0f2027 100%)" },
];
