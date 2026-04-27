const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('flight_search_db', 'root', 'Anshika@221103', {
  host: 'localhost',
  dialect: 'mysql',
});

module.exports = sequelize;