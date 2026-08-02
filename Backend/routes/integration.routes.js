const express = require('express');
const {
  syncLatestOrder,
  syncAllOrders,
  syncSpecificOrder,
} = require('../controllers/integration.controller');

const router = express.Router();

router.get('/sync/latest-order', syncLatestOrder);
router.get('/sync/all-orders', syncAllOrders);
router.post('/sync/order/:id', syncSpecificOrder);

module.exports = router;
