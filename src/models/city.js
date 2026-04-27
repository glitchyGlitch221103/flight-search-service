const { DataTypes } = require('sequelize');
const sequelize = require('../../db');

const City = sequelize.define('City', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  }
});

module.exports = City;