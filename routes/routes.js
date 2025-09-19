const express = require('express');
const router = express.Router();
const allApi = require('../api/api');

// Middleware to log incoming requests
router.use((req, res, next) => {
    console.log(`Method :: ${req.method}, URL :: ${req.path}`);
    next();
});

router.use('/', allApi);

module.exports = router;
