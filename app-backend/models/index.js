const sequelize = require('../config/db');

const User = require('./user')(sequelize);
const Employee = require('./employee')(sequelize);

module.exports = { sequelize, User, Employee };
