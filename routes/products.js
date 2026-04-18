const express = require('express');
const { protect, admin } = require('../middleware/auth');
const Product = require('../models/Product');

const router = express.Router();

// GET all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        console.error('Fetch products error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// GET single product by ID
router.get('/:id', async (req, res) => {
    try {
        if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(404).json({ message: 'Invalid Product ID format' });
        }
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error('Fetch product error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

router.post('/', protect, admin, async (req, res) => {
    try {
        const { title, description, price, image, category, sections, tags, stock } = req.body;
        const product = new Product({
            title,
            description,
            price,
            image,
            category,
            sections,
            tags,
            stock
        });
        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        console.error('Create product error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// PATCH/Update a product (admin only)
router.patch('/:id', protect, admin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            product.title = req.body.title || product.title;
            product.description = req.body.description || product.description;
            product.price = req.body.price || product.price;
            product.image = req.body.image || product.image;
            product.category = req.body.category || product.category;
            product.sections = req.body.sections || product.sections;
            product.tags = req.body.tags || product.tags;
            product.stock = req.body.stock || product.stock;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error('Update product error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE a product (admin only)
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            await Product.deleteOne({ _id: req.params.id });
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error('Delete product error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
