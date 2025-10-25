const pgp = require('pg-promise')();
const db = pgp({
    user: 'postgres',
    password: '020403',
    host: 'localhost',
    port: 5432,
    database: 'blog'
});

module.exports = db;