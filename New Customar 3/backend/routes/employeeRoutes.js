const express = require('express');
const {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  addPayment,
} = require('../controllers/employeeController');
const {
  validateCreateEmployee,
  validateUpdateEmployee,
  validateEmployeeId,
} = require('../middleware/validateEmployee');

const router = express.Router();

router.route('/').get(getEmployees).post(validateCreateEmployee, addEmployee);

router.route('/:id/payments').post(validateEmployeeId, addPayment);

router
  .route('/:id')
  .get(validateEmployeeId, getEmployeeById)
  .put(validateUpdateEmployee, updateEmployee)
  .delete(validateEmployeeId, deleteEmployee);

module.exports = router;
