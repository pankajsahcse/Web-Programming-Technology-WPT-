const express = require('express');
const router = express.Router();

router.get('/', (req, resp) => {
    resp.send('This is Home page');
});

router.get('/about', (req, resp) => {
    resp.send('This is About Page');
});

router.get('/contact', (req, resp) => {
    resp.send('This is Contact Page');
});

module.exports = router;