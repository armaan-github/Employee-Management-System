const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');
const Employee = require('../models/Employee');

// @route   GET api/employees
// @desc    Get all employees
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/employees/:id
// @desc    Get employee by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ msg: 'Employee not found' });
    }

    res.json(employee);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Employee not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   POST api/employees
// @desc    Create an employee
// @access  Private (Admin/Manager only)
router.post(
  '/',
  [
    auth,
    checkRole(['admin', 'manager']),
    [
      check('firstName', 'First name is required').not().isEmpty(),
      check('lastName', 'Last name is required').not().isEmpty(),
      check('email', 'Please include a valid email').isEmail(),
      check('position', 'Position is required').not().isEmpty(),
      check('department', 'Department is required').not().isEmpty()
    ]
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      // Check if employee with this email already exists
      const existingEmployee = await Employee.findOne({ email: req.body.email });
      if (existingEmployee) {
        return res.status(400).json({ msg: 'Employee with this email already exists' });
      }

      const {
        firstName,
        lastName,
        email,
        phone,
        position,
        department,
        salary,
        hireDate,
        address,
        dateOfBirth
      } = req.body;

      const newEmployee = new Employee({
        firstName,
        lastName,
        email,
        phone,
        position,
        department,
        salary,
        hireDate,
        address,
        dateOfBirth
      });

      const employee = await newEmployee.save();
      res.json(employee);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

// @route   PUT api/employees/:id
// @desc    Update an employee
// @access  Private (Admin/Manager only)
router.put(
  '/:id',
  [
    auth,
    checkRole(['admin', 'manager']),
    [
      check('firstName', 'First name is required').not().isEmpty(),
      check('lastName', 'Last name is required').not().isEmpty(),
      check('email', 'Please include a valid email').isEmail(),
      check('position', 'Position is required').not().isEmpty(),
      check('department', 'Department is required').not().isEmpty()
    ]
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      let employee = await Employee.findById(req.params.id);

      if (!employee) {
        return res.status(404).json({ msg: 'Employee not found' });
      }

      // Check if updating email and if it conflicts with another employee
      if (req.body.email !== employee.email) {
        const existingEmployee = await Employee.findOne({ email: req.body.email });
        if (existingEmployee) {
          return res.status(400).json({ msg: 'Employee with this email already exists' });
        }
      }

      const {
        firstName,
        lastName,
        email,
        phone,
        position,
        department,
        salary,
        hireDate,
        address,
        dateOfBirth
      } = req.body;

      // Update employee fields
      employee = await Employee.findByIdAndUpdate(
        req.params.id,
        {
          firstName,
          lastName,
          email,
          phone,
          position,
          department,
          salary,
          hireDate,
          address,
          dateOfBirth
        },
        { new: true }
      );

      res.json(employee);
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ msg: 'Employee not found' });
      }
      res.status(500).send('Server error');
    }
  }
);

// @route   DELETE api/employees/:id
// @desc    Delete an employee
// @access  Private (Admin only)
router.delete('/:id', [auth, checkRole(['admin'])], async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ msg: 'Employee not found' });
    }

    await Employee.findByIdAndRemove(req.params.id);

    res.json({ msg: 'Employee removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Employee not found' });
    }
    res.status(500).send('Server error');
  }
});

module.exports = router;
