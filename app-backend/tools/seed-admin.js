const { sequelize, User } = require('../models');
const bcrypt = require('bcrypt');
require('dotenv').config();

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    const username = 'admin';
    const exists = await User.findOne({ where: { username } });
    if (exists) {
      console.log('Admin already exists');
      process.exit(0);
    }
    const hashed = await bcrypt.hash('Admin@123', 10);
    const u = await User.create({ username, password: hashed, full_name: 'Administrator', role: 'admin' });
    console.log('Created admin user:', u.username);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
