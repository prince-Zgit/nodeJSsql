// // app.js
const express = require('express');
const cors = require('cors'); // Import the cors package
const app = express();
const routes = require('./routes/routes');

const corsOptions = {
    origin: 'http://localhost:4200', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions)); // Use the cors middleware with options

app.use(express.json()); // Parse JSON bodies
app.use('/', routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
















// const express = require('express');
// const app = express();
// const routes = require('./routes/routes');

// app.use(express.json()); // Parse JSON bodies
// app.use('/', routes);

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });