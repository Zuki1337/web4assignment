const express = require('express');
const router = express.Router();
const Measurement = require('../models/Measurement');

const allowedFields = ['field1', 'field2', 'field3'];

/**
 * GET time-series data
 * /api/measurements?field=field1&start_date=2024-10-01&end_date=2024-10-20
 */
router.get('/', async (req, res) => {
  try {
    const { field, start_date, end_date } = req.query;

    if (!allowedFields.includes(field)) {
      return res.status(400).json({ error: 'Invalid field name' });
    }

    const query = {};
    if (start_date || end_date) {
      query.timestamp = {};
      if (start_date) query.timestamp.$gte = new Date(start_date);
      if (end_date) query.timestamp.$lte = new Date(end_date);
    }

    const data = await Measurement.find(query)
      .sort({ timestamp: 1 })
      .select(`timestamp ${field}`);

    if (data.length === 0) {
      return res.status(404).json({ error: 'No data found' });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/metrics', async (req, res) => {
  try {
    const { field } = req.query;

    if (!allowedFields.includes(field)) {
      return res.status(400).json({ error: 'Invalid field name' });
    }

    const result = await Measurement.aggregate([
      {
        $group: {
          _id: null,
          avg: { $avg: `$${field}` },
          min: { $min: `$${field}` },
          max: { $max: `$${field}` },
          stdDev: { $stdDevPop: `$${field}` }
        }
      }
    ]);

    res.json(result[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
