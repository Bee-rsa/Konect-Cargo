const express     = require('express');
const router      = express.Router();
const CompanyRate = require('../models/CompanyRate');

router.post('/register', async (req, res) => {
  try {
    const existing = await CompanyRate.findOne({ email: req.body.email });
    if (existing) {
      return res.status(400).json({ message: 'Company with this email already exists' });
    }
    const company = new CompanyRate(req.body);
    await company.save();
    res.status(201).json({ message: 'Company registered successfully', company });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
});

router.get('/all', async (req, res) => {
  try {
    const companies = await CompanyRate.find({});
    res.json({ total: companies.length, companies });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch companies', error: err.message });
  }
});

router.post('/search', async (req, res) => {
  try {
    const {
      serviceMode, pickupCity, dropoffCity,
      weight, vehicleType, loadType, serviceLevel,
    } = req.body;

    const companies = await CompanyRate.find({
      isActive:     true,
      serviceModes: serviceMode,
    });

    const results = companies
      .map((c) => {
        let matchedRates = [];

        if (serviceMode === 'truck') {
          matchedRates = c.truckRates.filter((r) => {
            if (vehicleType && vehicleType !== '' && vehicleType !== 'Any vehicle') {
              if (r.vehicleType !== vehicleType) return false;
            }
            if (loadType && loadType !== '') {
              if (r.loadType !== loadType) return false;
            }
            return true;
          });
        } else {
          matchedRates = c.courierRates.filter((r) => {
            if (serviceLevel && serviceLevel !== '') {
              if (r.serviceLevel !== serviceLevel) return false;
            }
            return true;
          });
        }

        return { ...c.toObject(), matchedRates };
      })
      .filter((c) => c.matchedRates.length > 0);

    res.json({ results });

  } catch (err) {
    res.status(500).json({ message: 'Search failed', error: err.message });
  }
});

module.exports = router;