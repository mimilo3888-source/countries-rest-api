const Country = require('../models/Country');

// Question 1: What is the most populous country?
exports.getMostPopulous = async (req, res) => {
  try {
    const country = await Country.findOne().sort('-population');
    res.json({
      question: "What is the most populous country?",
      answer: country.name.common,
      population: country.population
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Question 2: How many countries are in each region?
exports.getCountriesByRegion = async (req, res) => {
  try {
    const regionCounts = await Country.aggregate([
      {
        $group: {
          _id: '$region',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);
    
    res.json({
      question: "How many countries are in each region?",
      answer: regionCounts
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Question 3: What is the average population by region?
exports.getAveragePopulationByRegion = async (req, res) => {
  try {
    const avgPop = await Country.aggregate([
      {
        $group: {
          _id: '$region',
          averagePopulation: { $avg: '$population' },
          count: { $sum: 1 }
        }
      },
      { $sort: { averagePopulation: -1 } }
    ]);
    
    res.json({
      question: "What is the average population by region?",
      answer: avgPop
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Question 4: Which countries have the most borders?
exports.getCountriesWithBorders = async (req, res) => {
  try {
    const countries = await Country.find({ 
      borders: { $exists: true, $not: { $size: 0 } }
    })
    .sort({ 'borders': -1 })
    .limit(10)
    .select('name.common region borders');
    
    res.json({
      question: "Which countries have the most borders?",
      count: countries.length,
      answer: countries.map(c => ({
        country: c.name.common,
        borderCount: c.borders.length,
        borders: c.borders
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Question 5: What is the largest country by area?
exports.getLargestByArea = async (req, res) => {
  try {
    const country = await Country.findOne().sort('-area');
    
    res.json({
      question: "What is the largest country by area?",
      answer: country.name.common,
      area: country.area + " km²"
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Question 6: How many countries are in the Americas?
exports.getAmericasCount = async (req, res) => {
  try {
    const count = await Country.countDocuments({ region: 'Americas' });
    const countries = await Country.find({ region: 'Americas' })
      .select('name.common subregion');
    
    res.json({
      question: "How many countries are in the Americas?",
      answer: count,
      countries: countries.map(c => c.name.common)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Question 7: What are the top 5 most populous countries?
exports.getTop5Populous = async (req, res) => {
  try {
    const countries = await Country.find()
      .sort('-population')
      .limit(5)
      .select('name.common population');
    
    res.json({
      question: "What are the top 5 most populous countries?",
      answer: countries.map(c => ({
        country: c.name.common,
        population: c.population
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Question 8: Which region has the most countries?
exports.getRegionWithMostCountries = async (req, res) => {
  try {
    const result = await Country.aggregate([
      {
        $group: {
          _id: '$region',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);
    
    res.json({
      question: "Which region has the most countries?",
      answer: result[0]._id,
      count: result[0].count
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};