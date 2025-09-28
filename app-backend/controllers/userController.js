const { User } = require('../models');
const bcrypt = require('bcrypt');

const list = async (req, res, next) => {
  try {
    const users = await User.findAll({ attributes: ['id','username','full_name','role','created_at'] });
    res.json({ users });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const { username, password, full_name, role } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashed, full_name, role });
    res.json({ user: { id: user.id, username: user.username, full_name: user.full_name, role: user.role } });
  } catch (err) { next(err); }
};

const getOne = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, { attributes: ['id','username','full_name','role'] });
    if (!user) return res.status(404).json({ message: 'Not found' });
    res.json({ user });
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const { username, password, full_name, role } = req.body;
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Not found' });
    if (password) user.password = await bcrypt.hash(password, 10);
    if (username) user.username = username;
    user.full_name = full_name;
    user.role = role;
    await user.save();
    res.json({ user: { id: user.id, username: user.username, full_name: user.full_name, role: user.role } });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Not found' });
    await user.destroy();
    res.json({ message: 'deleted' });
  } catch (err) { next(err); }
};

module.exports = { list, create, getOne, update, remove };
