const express = require('express');
const router = express.Router();
const {
  getMostPopulous,
  getCountriesByRegion,
  getAveragePopulationByRegion,
  getCountriesWithBorders,
  getLargestByArea,
  getAmericasCount,
  getTop5Populous,
  getRegionWithMostCountries
} = require('../controllers/analyticsController');

router.get('/most-populous', getMostPopulous);
router.get('/countries-by-region', getCountriesByRegion);
router.get('/average-population', getAveragePopulationByRegion);
router.get('/countries-with-borders', getCountriesWithBorders);
router.get('/largest-area', getLargestByArea);
router.get('/americas-count', getAmericasCount);
router.get('/top-5-populous', getTop5Populous);
router.get('/region-most-countries', getRegionWithMostCountries);

module.exports = router;