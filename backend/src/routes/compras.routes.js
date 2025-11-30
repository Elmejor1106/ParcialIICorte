const express = require('express');
const router = express.Router();
const compraCtrl = require('../controllers/compra.controller');

router.get('/', compraCtrl.getCompras);
router.post('/', compraCtrl.createCompra);

module.exports = router;
