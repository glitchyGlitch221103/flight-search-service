const express = require('express');

const app = express();

app.use(express.json());

app.get('/api/v1/cities', async (req, res) => {
    
    const cities = await City.findAll();
    res.status(200).json ({
        message :"all cities",
        data : cities,
        success : true,
        err :{}
    })
});

app.post('/api/v1/cities', async (req, res) => {
    const cityName = req.body.name;

    const city = await City.create({ name: cityName });

    res.status(201).json({
        message: 'City created successfully',
        data: city,
        success: true,
        err: {}
    });
});

app.get('/api/v1/cities/:id', async(req, res) => {
    const id = parseInt(req.params.id);

    const cities = [
        { id: 1, name: 'Delhi' },
        { id: 2, name: 'Mumbai' },
        { id: 3, name: 'Bangalore' }
    ];

    const city = cities.find(city => city.id === id);

    if (!city) {
        return res.status(404).json({
            message: "no city exist matching with current id",
            data: {},
            success: false,
            err: "city doesnt exist"
        });
    }

    res.status(200).json({
        message: "here is the city with matching id",
        data: city,
        success: true,
        err: {}
    });
});

app.delete('/api/v1/cities/:id', (req, res) => {
    const numericId = parseInt(req.params.id);

    const cities = [
        { id: 1, name: 'Delhi' },
        { id: 2, name: 'Mumbai' },
        { id: 3, name: 'Bangalore' }
    ];

    let reqCity = null;

    for (let i = 0; i < cities.length; i++) {
        if (cities[i].id === numericId) {
            reqCity = cities[i];
            break;
        }
    }

    if (reqCity === null) {
        return res.status(404).json({
            message: "no city exist matching with current id",
            data: {},
            success: false,
            err: "city doesnt exist"
        });
    } else {
        return res.status(200).json({
            message: `city found with id-> ${numericId}`,
            data: reqCity,
            success: true,
            err: {}
        });
    }
});

const sequelize = require('../db');

sequelize.authenticate()
    .then(() => console.log('Connected to MySQL successfully'))
    .catch((err) => console.error('Connection failed:', err));

const City = require('./models/city');

City.sync({ force: false })
    .then(() => console.log('Cities table is ready'))
    .catch((err) => console.error('Table sync failed:', err));

app.listen(3000, () => {
    console.log('Server started on port 3000');
});