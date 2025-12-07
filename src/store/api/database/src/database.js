// src/store/api/database/src/database.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // файл будет создан в корне проекта
  logging: false // отключаем логи SQL запросов
});

module.exports = sequelize;