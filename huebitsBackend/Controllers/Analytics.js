const SoilData = require('../Models/DataModel.js');

const getTodaysData = async (req, res) => {
    const { userId } = req.params;
    try {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);
        const todaysData = await SoilData.find({
            userId: userId,
            date: { $gte: startOfDay, $lte: endOfDay }
        }).sort({ date: -1 });
        return res.status(200).json(todaysData);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to retrieve today\'s data' });
    }
};

const getHistoryData = async (req, res) => {
    const { userId,startDate,endDate } = req.params;
    try {
        const start = new Date(startDate);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        const historyData = await SoilData.find({
            userId: userId,
            date: { $gte: start, $lte: end }
        }).sort({ date: -1 });
        return res.status(200).json(historyData);
    }
    catch (error) {
        return res.status(500).json({ error: 'Failed to retrieve history data' });
    }
};

module.exports = {
    getTodaysData,
    getHistoryData
};

