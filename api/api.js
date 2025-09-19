// api/api.js
const express = require('express');
const router = express.Router();
const ModelRawNonQuery = require('../obj/modelRawNonQuery');
const RawView = require('../obj/rawView');
const ValidationRawView = require('../obj/validationRawView');


router.get('/', (req, res) => {
    res.send('<h2 style="color: blue;">WELCOME TO NODE</h2>');
});


router.post('/logout', (req, res) => {
    console.log(req.body)
    res.send('<h2 style="color: blue;">WELCOME TO NODE</h2>');
});

router.post('/abc', (req, res) => {
    console.log(req.body)
    res.send('<h2 style="color: blue;">WELCOME TO NODE</h2>');
});

router.get('/home', (req, res) => {
    // const userId = req.query.iduser;
    const userId = 2;
    if (userId) {
        let obj = new ModelRawNonQuery(req, res);
        obj.nonqrysql = `SELECT * FROM users`;
        obj.prepare();
        obj.execute((error, result) => {
            if (error) {
                res.status(500).json({ error: error.message });
            } else {
                let objv = new RawView(res);
                objv.prepare({ message: "get data", data: result });
                objv.execute();
            }
        });
    } else {
        let objv = new ValidationRawView(res);
        objv.prepare();
        objv.execute();
    }
});



router.post('/registration', (req, res) => {
    console.log(req.body)
    let sdata = req.body;
    let obj = new ModelRawNonQuery(req, res);
    obj.nonqrysql = `INSERT INTO user_registration (name, email, phoneNumber, username, password, terms) VALUES ('${sdata.name}', '${sdata.email}', '${sdata.phoneNumber}', '${sdata.username}', '${sdata.password}', '${sdata.terms}')`;
    obj.prepare();
    obj.execute((error, result) => {
        if (error) {
            res.status(500).json({ error: error.message });
        } else {
            let objv = new RawView(res);
            objv.prepare({ message: "Inserted Successfully", data: result });
            objv.execute();
        }
        });

  });
  
module.exports = router;












