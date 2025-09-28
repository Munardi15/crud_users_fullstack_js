const { Employee } = require('../models');
const fs = require('fs');
const path = require('path');

const list = async (req, res, next) => {
  try {
    const employees = await Employee.findAll();
    res.json({ employees });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { name, email, phone, position } = req.body;
    const photo = req.file ? req.file.filename : null;

    const exists = await Employee.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({ message: "Email sudah terdaftar" });
    }

    const emp = await Employee.create({ name, email, phone, position, photo });
    res.json({ employee: emp });
  } catch (err) {
    next(err);
  }
};

const getOne = async (req, res, next) => {
  try {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Not found' });
    res.json({ employee: emp });
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Not found' });
    const { name, email, phone, position } = req.body;
    if (req.file) {
      if (emp.photo) {
        const old = path.join(process.env.UPLOAD_DIR || 'uploads', emp.photo);
        if (fs.existsSync(old)) fs.unlinkSync(old);
      }
      emp.photo = req.file.filename;
    }
    emp.name = name;
    emp.email = email;
    emp.phone = phone;
    emp.position = position;
    await emp.save();
    res.json({ employee: emp });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Not found' });
    if (emp.photo) {
      const old = path.join(process.env.UPLOAD_DIR || 'uploads', emp.photo);
      if (fs.existsSync(old)) fs.unlinkSync(old);
    }
    await emp.destroy();
    res.json({ message: 'deleted' });
  } catch (err) { next(err); }
};

module.exports = { list, create, getOne, update, remove };
