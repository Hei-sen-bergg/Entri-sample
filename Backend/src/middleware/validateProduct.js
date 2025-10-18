const validateProduct = (req, res, next) => {
    const { name, price, category } = req.body;

    if(!name || !price || !category) {
        return res.status(400).json({ error: 'All fileds are required' });
    }
    
    next();
};

module.exports = validateProduct;