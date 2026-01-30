const mongoose = require('mongoose');
const Measurement = require('./backend/models/Measurement'); // Путь к вашей модели

const seedData = async () => {
  try {
    // Подключение к вашей БД
    await mongoose.connect('mongodb://localhost:27017/analytics_db');
    console.log('Connected to MongoDB for seeding...');

    // Очистка старых данных (опционально)
    await Measurement.deleteMany({});

    const measurements = [];
    const now = new Date();

    // Генерация данных за последние 10 дней
    for (let i = 0; i < 10; i++) {
      const date = new Date();
      date.setDate(now.getDate() - i);

      measurements.push({
        timestamp: date,
        field1: Math.floor(Math.random() * 100),
        field2: Math.floor(Math.random() * 100),
        field3: Math.floor(Math.random() * 100),
        metadata: `Test record ${i}`
      });
    }

    await Measurement.insertMany(measurements);
    console.log('Database seeded successfully!');
    
    process.exit();
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedData();