require('dotenv').config();

const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Country = require('../models/Country');

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Country CRUD Operations', () => {
  let countryId;

  test('GET /api/countries - should return all countries', async () => {
    const response = await request(app).get('/api/countries');
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  test('POST /api/countries - should create a new country', async () => {
    const newCountry = {
      name: { 
        common: 'Test Country', 
        official: 'Republic of Test' 
      },
      region: 'Test Region',
      population: 1000000,
      area: 50000
    };
    
    const response = await request(app)
      .post('/api/countries')
      .send(newCountry);
    
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.name.common).toBe('Test Country');
    
    countryId = response.body.data._id;
  });

  test('GET /api/countries/:id - should return a single country', async () => {
    const response = await request(app).get(`/api/countries/${countryId}`);
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data._id).toBe(countryId);
  });

  test('PUT /api/countries/:id - should update a country', async () => {
    const response = await request(app)
      .put(`/api/countries/${countryId}`)
      .send({ population: 2000000 });
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.population).toBe(2000000);
  });

  test('DELETE /api/countries/:id - should delete a country', async () => {
    const response = await request(app).delete(`/api/countries/${countryId}`);
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});

describe('Analytics Endpoints', () => {
  test('GET /api/analytics/most-populous - should return most populous country', async () => {
    const response = await request(app).get('/api/analytics/most-populous');
    expect(response.status).toBe(200);
    expect(response.body.question).toBeDefined();
    expect(response.body.answer).toBeDefined();
    expect(response.body.population).toBeDefined();
  });

  test('GET /api/analytics/countries-by-region - should return region counts', async () => {
    const response = await request(app).get('/api/analytics/countries-by-region');
    expect(response.status).toBe(200);
    expect(response.body.question).toBeDefined();
    expect(Array.isArray(response.body.answer)).toBe(true);
    expect(response.body.answer.length).toBeGreaterThan(0);
  });

  test('GET /api/analytics/top-5-populous - should return top 5 countries', async () => {
    const response = await request(app).get('/api/analytics/top-5-populous');
    expect(response.status).toBe(200);
    expect(response.body.question).toBeDefined();
    expect(Array.isArray(response.body.answer)).toBe(true);
    expect(response.body.answer.length).toBe(5);
  });
});