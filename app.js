const express = require('express');
const cors = require('cors');

const measurementsRoutes = require('./routes/measurements');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/measurements', measurementsRoutes);

module.exports = app;
