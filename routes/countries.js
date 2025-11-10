const express = require('express');
const router = express.Router();
const {
  getAllCountries,
  getCountryById,
  createCountry,
  updateCountry,
  deleteCountry
} = require('../controllers/countryController');

router.route('/')
  .get(getAllCountries)
  .post(createCountry);

router.route('/:id')
  .get(getCountryById)
  .put(updateCountry)
  .delete(deleteCountry);

module.exports = router;