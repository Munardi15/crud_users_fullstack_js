const { User } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const register = async (req, res, next) => {
  try {
    const { username, password, full_name, role } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'username & password required' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashed, full_name, role });
    res.json({ message: 'ok', user: { id: user.id, username: user.username } });
  } catch (err) { next(err); }
};

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ where: { username } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.TOKEN_EXPIRES_IN || '7d' });
    res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
  } catch (err) { next(err); }
};

const me = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: ['id','username','full_name','role'] });
    res.json({ user });
  } catch (err) { next(err); }
};

module.exports = { register, login, me };
