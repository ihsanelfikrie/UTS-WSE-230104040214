let employees = require('../data/employees');

// GET all employees
const getAllEmployees = (req, res) => {
  res.status(200).json({
    status: "success",
    data: employees
  });
};

// GET employee by id
const getEmployeeById = (req, res) => {
  const id = parseInt(req.params.id);
  const employee = employees.find(emp => emp.id === id);

  if (!employee) {
    return res.status(404).json({
      status: "fail",
      message: "Employee not found"
    });
  }

  res.status(200).json({
    status: "success",
    data: employee
  });
};

// POST create new employee
const createEmployee = (req, res) => {
  const { name, position, salary } = req.body;

  // Validasi field wajib
  if (!name) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'name' wajib diisi"
    });
  }

  if (!position) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'position' wajib diisi"
    });
  }

  if (!salary) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'salary' wajib diisi"
    });
  }

  // Buat employee baru
  const newEmployee = {
    id: employees.length > 0 ? employees[employees.length - 1].id + 1 : 1,
    name,
    position,
    salary: parseInt(salary)
  };

  employees.push(newEmployee);

  res.status(201).json({
    status: "success",
    data: newEmployee
  });
};

// PUT update employee
const updateEmployee = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, position, salary } = req.body;

  const employeeIndex = employees.findIndex(emp => emp.id === id);

  if (employeeIndex === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Employee not found"
    });
  }

  // Validasi field wajib
  if (!name) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'name' wajib diisi"
    });
  }

  if (!position) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'position' wajib diisi"
    });
  }

  if (!salary) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'salary' wajib diisi"
    });
  }

  // Update data
  employees[employeeIndex] = {
    id,
    name,
    position,
    salary: parseInt(salary)
  };

  res.status(200).json({
    status: "success",
    data: employees[employeeIndex]
  });
};

// DELETE employee
const deleteEmployee = (req, res) => {
  const id = parseInt(req.params.id);
  const employeeIndex = employees.findIndex(emp => emp.id === id);

  if (employeeIndex === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Employee not found"
    });
  }

  employees.splice(employeeIndex, 1);

  res.status(204).send();
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};