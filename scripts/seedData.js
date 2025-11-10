
require('dotenv').config();
const mongoose = require('mongoose');
const Country = require('../models/Country');
const { data } = require('./Tsai_Lo_data');

const loadData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
    
    await Country.deleteMany();
    console.log('Cleared existing data');
    
    await Country.insertMany(data);
    console.log(`✅ Successfully inserted ${data.length} countries!`);
    
    await mongoose.disconnect();
    console.log('MongoDB Disconnected');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

loadData();