
const mongoose = require('mongoose');

const countrySchema = new mongoose.Schema({
  name: {
    common: { type: String, required: true },
    official: { type: String }
  },
  capital: [String],
  region: { type: String, required: true },
  subregion: String,
  population: { type: Number, required: true },
  area: Number,
  languages: mongoose.Schema.Types.Mixed,
  currencies: mongoose.Schema.Types.Mixed,
  borders: [String],
  timezones: [String],
  flags: {
    png: String,
    svg: String
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Country', countrySchema);