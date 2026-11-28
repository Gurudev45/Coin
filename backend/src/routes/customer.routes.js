const express = require('express');
const router = express.Router();
const {
  getCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  resetPassword,
} = require('../controllers/customer.controller');
const { authenticate, requireAdmin } = require('../middleware/auth.middleware');
const {
  customerCreateValidators,
  customerUpdateValidators,
  resetPasswordValidators,
} = require('../validators/customer.validator');

router.use(authenticate);

// Listing IDs is scoped in controller: Admin sees all, user sees own + IDs they created
router.get('/', getCustomers);

// Single customer lookup (Admin sees any; user sees own + IDs they created)
router.get('/:id', getCustomer);

// Any authenticated user (admin or user account) can add a new ID
router.post('/', customerCreateValidators, createCustomer);

// Edit, delete, and password reset require Admin
router.put('/:id', requireAdmin, customerUpdateValidators, updateCustomer);
router.delete('/:id', requireAdmin, deleteCustomer);
router.post('/:id/reset-password', requireAdmin, resetPasswordValidators, resetPassword);

module.exports = router;
