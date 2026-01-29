function getRandom(min, max, decimals = 2) {
    return Number((Math.random() * (max - min) + min).toFixed(decimals));
}

const sensorData = {
    ph: getRandom(5.5, 7.5),
    moisture: getRandom(20, 80),
    humidity: getRandom(30, 90),
    nutrientLevel: getRandom(40, 100),
    npk: {
        nitrogen: getRandom(10, 60),
        phosphorus: getRandom(5, 40),
        potassium: getRandom(10, 50),
    },
    temperature: getRandom(15, 40)
};

module.exports = sensorData;