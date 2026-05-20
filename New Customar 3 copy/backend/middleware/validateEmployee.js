const { body, param, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

const employeeBodyRules = [
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required')
    .isLength({ max: 120 })
    .withMessage('Full name cannot exceed 120 characters'),
  body('email')
    .optional({ values: 'falsy' })
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('phoneNumber')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required'),
  body('address').optional({ values: 'falsy' }).trim(),
  body('salary')
    .notEmpty()
    .withMessage('Salary/rate is required')
    .isFloat({ min: 0 })
    .withMessage('Salary must be a non-negative number'),
  body('role').trim().notEmpty().withMessage('Role is required'),
  body('joinDate').optional().isISO8601().withMessage('Join date must be a valid date'),
  body('profileImage').optional().isString(),
  body('idDocumentImage').optional().isString(),
  body('employeeId').optional().trim(),
  body('status')
    .optional()
    .isIn(['active', 'inactive', 'on-leave'])
    .withMessage('Status must be active, inactive, or on-leave'),
  body('notes').optional({ values: 'falsy' }).trim(),
];

const validateCreateEmployee = [...employeeBodyRules, handleValidationErrors];

const validateUpdateEmployee = [
  param('id').isMongoId().withMessage('Invalid employee ID'),
  body('fullName').optional().trim().notEmpty().withMessage('Full name cannot be empty'),
  body('email').optional().trim().isEmail().withMessage('Please provide a valid email address'),
  body('phoneNumber').optional().trim().notEmpty().withMessage('Phone number cannot be empty'),
  body('salary').optional().isFloat({ min: 0 }).withMessage('Salary must be non-negative'),
  body('role').optional().trim().notEmpty().withMessage('Role cannot be empty'),
  body('status')
    .optional()
    .isIn(['active', 'inactive', 'on-leave'])
    .withMessage('Status must be active, inactive, or on-leave'),
  handleValidationErrors,
];

const validateEmployeeId = [
  param('id').isMongoId().withMessage('Invalid employee ID'),
  handleValidationErrors,
];

module.exports = {
  validateCreateEmployee,
  validateUpdateEmployee,
  validateEmployeeId,
};
