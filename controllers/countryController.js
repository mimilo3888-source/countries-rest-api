const Country = require('../models/Country');

// @desc    Get all countries
// @route   GET /api/countries
exports.getAllCountries = async (req, res) => {
  try {
    const countries = await Country.find();
    res.status(200).json({
      success: true,
      count: countries.length,
      data: countries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get single country by ID
// @route   GET /api/countries/:id
exports.getCountryById = async (req, res) => {
  try {
    const country = await Country.findById(req.params.id);
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: country
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Create new country
// @route   POST /api/countries
exports.createCountry = async (req, res) => {
  try {
    const country = await Country.create(req.body);
    
    res.status(201).json({
      success: true,
      data: country
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update country
// @route   PUT /api/countries/:id
exports.updateCountry = async (req, res) => {
  try {
    const country = await Country.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: country
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Delete country
// @route   DELETE /api/countries/:id
exports.deleteCountry = async (req, res) => {
  try {
    const country = await Country.findByIdAndDelete(req.params.id);
    
    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};