const express = require('express');
const { Category, Product } = require('../database/models');
const router = express.Router();

// Все категории
router.get('/all', async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ status: 'ERR', message: error.message });
    }
});

// Категория с товарами по ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        if (isNaN(id)) {
            return res.status(400).json({ status: 'ERR', message: 'Неверный ID' });
        }
        
        const category = await Category.findByPk(+id);
        if (!category) {
            return res.status(404).json({ status: 'ERR', message: 'Категория не найдена' });
        }
        
        const products = await Product.findAll({ where: { categoryId: +id } });
        
        res.json({
            status: 'OK',
            category,
            products: products
        });
    } catch (error) {
        res.status(500).json({ status: 'ERR', message: error.message });
    }
});

module.exports = router;