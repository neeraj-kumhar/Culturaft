const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: String, required: true },
    image: { type: String, required: true },
    category: { 
        type: String, 
        required: true,
        enum: [
            'New', 'Lounging', 'Furniture', 'Outdoor', 'Work Office', 
            'Bedding', 'Bath', 'Lighting', 'Rugs', 'Pillows & Decor', 
            'Art & Mirrors', 'Tabletop & Bar', 'Storage', 'Holidays', 'Gifts'
        ]
    },
    sections: [{
        type: String,
        enum: ['New & Featured', 'Designed for Lounging', 'New Outdoor Arrivals']
    }],
    tags: [{
        type: String,
        enum: [
            'SHOP OUTDOOR SEATING', 'SHOP OUTDOOR DINING', 'SHOP GARDEN DECOR', 
            'SHOP POOLSIDE CHAISES', 'FOR THE RESTRO', 'FOR THE CAFE', 
            'FOR THE OFFICE', 'FOR THE HOTEL', 'BEDS & HEADBOARDS', 
            'DINING TABLES', 'DINING CHAIRS', 'COFFEE TABLES', 'RUGS', 'LIGHTING'
        ]
    }],
    stock: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
