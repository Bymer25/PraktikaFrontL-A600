const express = require('express');
const { Product } = require('../database/models');
const router = express.Router();

// Все товары
router.get('/all', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ status: 'ERR', message: error.message });
    }
});

// Товар по ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        if (isNaN(id)) {
            return res.status(400).json({ status: 'ERR', message: 'Неверный ID' });
        }
        
        const product = await Product.findByPk(+id);
        if (!product) {
            return res.status(404).json({ status: 'ERR', message: 'Товар не найден' });
        }
        
        res.json(product);
    } catch (error) {
        res.status(500).json({ status: 'ERR', message: error.message });
    }
});

// Товары по категории
router.get('/category/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        if (isNaN(id)) {
            return res.status(400).json({ status: 'ERR', message: 'Неверный ID' });
        }
        
        const products = await Product.findAll({ where: { categoryId: +id } });
        res.json(products);
    } catch (error) {
        res.status(500).json({ status: 'ERR', message: error.message });
    }
});

module.exports = router;