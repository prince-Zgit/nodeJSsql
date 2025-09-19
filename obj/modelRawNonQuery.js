const pool = require('../mysql/connection');

class ModelRawNonQuery {
    constructor(req, res) {
        this.req = req;
        this.res = res;
        this.nonqrysql = '';
    }

    prepare() {
        console.log(`SQL query: ${this.nonqrysql}`);
    }

    execute(callback) {
        pool.getConnection((err, connection) => {
            if (err) {
                console.error('Error getting connection from pool:', err);
                callback(err, null);
                return;
            }

            connection.query(this.nonqrysql, (error, results) => {
                connection.release(); // Release the connection back to the pool
                console.log(results)
                if (error) {
                    console.error('Query error:', error);
                    callback(error, null);
                } else {
                    callback(null, results);
                }
            });
        });
    }
}

module.exports = ModelRawNonQuery;










// // obj/modelRawNonQuery.js
// const connection = require('../mysql/connection');

// class ModelRawNonQuery {
//     constructor(req, res) {
//         this.req = req;
//         this.res = res;
//         this.nonqrysql = '';
//     }

//     prepare() {
//         console.log(`SQL query: ${this.nonqrysql}`);
//     }

//     execute(callback) {
//         connection.query(this.nonqrysql, (error, results) => {
//             console.log(results)
//             callback(error, results);
//         });
//     }
// }

// module.exports = ModelRawNonQuery;
