const Employee = require('../models/Employee');

/**
 * Generate a unique employee ID (e.g. EMP-00001).
 */
const generateEmployeeId = async () => {
  const count = await Employee.countDocuments();
  const next = String(count + 1).padStart(5, '0');
  return `EMP-${next}`;
};

/**
 * Build a unique email when the UI does not collect one.
 */
const buildEmailFromPhone = (phoneNumber, employeeId) => {
  const digits = String(phoneNumber).replace(/\D/g, '') || 'staff';
  const suffix = employeeId ? employeeId.toLowerCase() : digits;
  return `emp.${suffix}.${digits}@tailor-erp.local`;
};

/**
 * @route   POST /api/employees
 * @desc    Add a new employee
 */
const addEmployee = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      phoneNumber,
      address = '',
      salary,
      role,
      joinDate,
      profileImage = '',
      idDocumentImage = '',
      employeeId,
      status = 'active',
      notes = '',
    } = req.body;

    const newEmployeeId = employeeId || (await generateEmployeeId());
    const resolvedEmail =
      email && email.trim()
        ? email.trim().toLowerCase()
        : buildEmailFromPhone(phoneNumber, newEmployeeId);

    const existing = await Employee.findOne({
      $or: [{ employeeId: newEmployeeId.toUpperCase() }, { email: resolvedEmail }],
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Employee with this ID or email already exists',
      });
    }

    const employee = await Employee.create({
      fullName,
      email: resolvedEmail,
      phoneNumber,
      address,
      salary,
      role,
      joinDate: joinDate || new Date(),
      profileImage,
      idDocumentImage,
      employeeId: newEmployeeId.toUpperCase(),
      status,
      notes,
      production: [],
      payments: [],
    });

    res.status(201).json({
      success: true,
      message: 'Employee added successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/employees
 * @desc    Get all employees
 */
const getEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/employees/:id
 * @desc    Get single employee by MongoDB _id
 */
const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/employees/:id
 * @desc    Update employee
 */
const updateEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    const updatable = [
      'fullName',
      'email',
      'phoneNumber',
      'address',
      'salary',
      'role',
      'joinDate',
      'profileImage',
      'idDocumentImage',
      'status',
      'notes',
    ];

    updatable.forEach((field) => {
      if (req.body[field] !== undefined) {
        employee[field] = req.body[field];
      }
    });

    if (req.body.employeeId) {
      employee.employeeId = String(req.body.employeeId).toUpperCase();
    }

    const updated = await employee.save();

    res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/employees/:id
 * @desc    Delete employee
 */
const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    await employee.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/employees/:id/payments
 * @desc    Record a payment for an employee
 */
const addPayment = async (req, res, next) => {
  try {
    const { amount, date, type = 'salary', note = '' } = req.body;

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid payment amount is required',
      });
    }

    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    employee.payments.push({
      amount: Number(amount),
      date: date || new Date().toISOString().slice(0, 10),
      type,
      note,
    });

    await employee.save();

    res.status(200).json({
      success: true,
      message: 'Payment recorded successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  addPayment,
};
