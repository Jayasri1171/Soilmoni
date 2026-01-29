const SoilData=require('../Models/DataModel.js');

async function generateManualData(req,res){
    const {data}=req.body;
    try {
        const newData = new SoilData({
            userId: data.userId,
            ph: data.ph,
            moisture: data.moisture,
            humidity: data.humidity,
            nutrientLevel: data.nutrientLevel,
            npk: {
                nitrogen: data.nitrogen,
                phosphorus: data.phosphorus,
                potassium: data.potassium
            },
            temperature: data.temperature,
            date:data.date
        });
        const savedData = await newData.save();
        return res.status(201).json(savedData);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to generate manual data' });
    }
}

async function generateRandomly(req,res) {
    const { userId } = req.body;
    const sensorData = generateSensorData();
    try {
        const newData = new SoilData({
            userId: userId,
            ph: sensorData.ph,
            moisture: sensorData.moisture,
            humidity: sensorData.humidity,
            nutrientLevel: sensorData.nutrientLevel,
            npk: {
                nitrogen: sensorData.npk.nitrogen,
                phosphorus: sensorData.npk.phosphorus,
                potassium: sensorData.npk.potassium
            },
            temperature: sensorData.temperature,
            date: new Date()
        });
        const savedData = await newData.save();
        return res.status(201).json(savedData);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to generate random data' });
    }
}

function generateRandomDate() {
    const start = new Date(2023, 0, 1);
    const end = new Date();
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generateSensorData(){
    return {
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
    }
}

function getRandom(min, max, decimals = 2) {
    return Number((Math.random() * (max - min) + min).toFixed(decimals));
}

async function generateRandomHistoryData(req, res) {
  const { userId, count = 50 } = req.body;

  try {
    const records = [];

    for (let i = 0; i < count; i++) {
      const sensorData = generateSensorData();

      records.push({
        userId,
        ...sensorData,
        date: generateRandomDate()
      });
    }

    const savedRecords = await SoilData.insertMany(records);
    return res.status(201).json({
      message: `${savedRecords.length} historical records created`,
      data: savedRecords
    });

  } catch (error) {
    console.error('Error generating historical data:', error);
    return res.status(500).json({ error: 'Failed to generate historical data' });
  }
}

module.exports={generateRandomly,generateManualData,generateRandomHistoryData};