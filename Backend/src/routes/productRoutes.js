const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const validateProduct = require('../middleware/validateProduct');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');


router.get('/', authMiddleware, roleMiddleware('[user, admin]'), productController.getProducts);

router.get('/:id', authMiddleware, productController.getProductById);

router.post('/', authMiddleware, validateProduct, productController.createProduct);

router.put('/:id', authMiddleware, productController.updateProduct);

router.patch('/:id', authMiddleware, productController.partialUpdateProduct);

router.delete('/:id', authMiddleware, productController.deleteProduct);


module.exports = router;