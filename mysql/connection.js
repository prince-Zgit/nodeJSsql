const mysql = require('mysql');

const pool = mysql.createPool({
    connectionLimit: 10, 
    host: "localhost",
    user: "",
    password: "",
    database: "",
    PORT : "3000"
});

pool.on('acquire', function (connection) {
    console.log('Connection %d acquired', connection.threadId);
});

pool.on('release', function (connection) {
    console.log('Connection %d released', connection.threadId);
});

pool.on('error', function (err) {
    console.error('Database error:', err.code);
});

module.exports = pool;










// Using a connection pool with pool.getConnection and connection.release provides better performance, efficient resource utilization, improved error handling, and a more scalable solution for managing database connections in a Node.js application.

// // mysql/connection.js
// const mysql = require('mysql');

// const connection = mysql.createConnection({
//     host: "192.187.125.18",
//     user: "vikasteam",
//     password: "nhUKEaveah1mrGU",
//     database: "fsdialerv1",
//     PORT : "3306"
// });


// connection.connect((err) => {
//     if (err) {
//         console.error('Error connecting to the database:', err.stack);
//         return;
//     }
//     console.log('Connected to the database');
// });

// module.exports = connection;

