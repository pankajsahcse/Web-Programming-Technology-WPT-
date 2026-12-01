const express = require('express');
const app = express();

const pageRoutes = require('./routes/pageRoutes')

app.use('/', pageRoutes);

app.listen(3131, () => {
    console.log('Server is running on port no: 3131');
});