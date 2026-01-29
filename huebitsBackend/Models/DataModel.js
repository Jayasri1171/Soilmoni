const mongoose = require('mongoose');

const NpkSchema = new mongoose.Schema({
    nitrogen: {
        type: Number,
        required: true
    },
    phosphorus: {
        type: Number,
        required: true
    },
    potassium: {
        type: Number,
        required: true
    }
}, { _id: false });

const DataSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    ph: {
        type: Number,
        required: true
    },
    moisture: {
        type: Number,
        required: true
    },
    humidity: {
        type: Number,
        required: true
    },
    nutrientLevel: {
        type: Number,
        required: true
    },
    npk: {
        type: NpkSchema,
        required: true
    },
    temperature: {
        type: Number,
        required: true
    },
    date:{
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('SoilData', DataSchema);
