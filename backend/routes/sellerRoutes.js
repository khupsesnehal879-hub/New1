const express = require('express');
const router = express.Router();
const sellerController = require('../controllers/sellerController');

router.post('/add-member', sellerController.addMember);
router.post('/add-product', sellerController.addProduct);
router.get('/dashboard/:seller_id', sellerController.dashboard);
router.get('/member-report/:seller_id', sellerController.memberReport);
router.get('/products/:seller_id', sellerController.getProducts);

module.exports = router;