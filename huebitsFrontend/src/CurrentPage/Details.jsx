import axios from 'axios';
import React, { useState, useEffect } from 'react';
import './Details.css';

const Details = ({ userId }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function getData() {
        if (!userId) {
            setData(null);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const response = await axios.get(`http://localhost:3000/data/todays-data/${userId}`);
            console.log(response);
            setData(response.data[0]);
        } catch (error) {
            console.error("Error fetching data:", error);
            setError("Failed to load sensor data. Please try again.");
            setData(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getData();
    }, [userId]);

    const formatValue = (value, unit = '') => {
        if (value === undefined || value === null) return '--';
        return `${value} ${unit}`.trim();
    };

    if (!userId) {
        return (
            <div className="details-container">
                <div className="empty-selection">
                    <div className="empty-icon">📊</div>
                    <h3>No User Selected</h3>
                    <p>Please select a user from the list to view their sensor data</p>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="details-container">
                <div className="loader-container">
                    <div className="loader"></div>
                    <p>Loading sensor data...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="details-container">
                <div className="error-container">
                    <div className="error-icon">⚠️</div>
                    <h3>Error Loading Data</h3>
                    <p className="error-message">{error}</p>
                    <button onClick={getData} className="retry-button">
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="details-container">
                <div className="empty-data">
                    <div className="empty-icon">📈</div>
                    <h3>No Data Available</h3>
                    <p>No sensor data found for the selected user</p>
                </div>
            </div>
        );
    }

    return (
        <div className="details-container">
            <div className="data-header">
                <h3>Today's Sensor Readings</h3>
                <div className="last-updated">
                    <span className="update-icon">🔄</span>
                    <span>Updated just now</span>
                </div>
            </div>

            <div className="sensors-grid">
                {/* Main Sensors */}
                <div className="sensor-card primary">
                    <div className="sensor-icon">🌡️</div>
                    <div className="sensor-info">
                        <span className="sensor-label">Temperature</span>
                        <span className="sensor-value">{formatValue(data.temperature, '°C')}</span>
                    </div>
                </div>

                <div className="sensor-card primary">
                    <div className="sensor-icon">💧</div>
                    <div className="sensor-info">
                        <span className="sensor-label">Humidity</span>
                        <span className="sensor-value">{formatValue(data.humidity, '%')}</span>
                    </div>
                </div>

                <div className="sensor-card primary">
                    <div className="sensor-icon">🧪</div>
                    <div className="sensor-info">
                        <span className="sensor-label">pH Level</span>
                        <span className="sensor-value">{formatValue(data.ph)}</span>
                    </div>
                </div>

                <div className="sensor-card primary">
                    <div className="sensor-icon">💦</div>
                    <div className="sensor-info">
                        <span className="sensor-label">Moisture</span>
                        <span className="sensor-value">{formatValue(data.moisture, '%')}</span>
                    </div>
                </div>

                <div className="sensor-card primary">
                    <div className="sensor-icon">🌿</div>
                    <div className="sensor-info">
                        <span className="sensor-label">Nutrient Level</span>
                        <span className="sensor-value">{formatValue(data.nutrientLevel)}</span>
                    </div>
                </div>

                {/* NPK Values */}
                <div className="sensor-group">
                    <h4 className="group-title">NPK Levels</h4>
                    <div className="npk-grid">
                        <div className="sensor-card npk nitrogen">
                            <div className="sensor-icon">N</div>
                            <div className="sensor-info">
                                <span className="sensor-label">Nitrogen</span>
                                <span className="sensor-value">{formatValue(data.npk?.nitrogen, 'ppm')}</span>
                            </div>
                        </div>

                        <div className="sensor-card npk phosphorus">
                            <div className="sensor-icon">P</div>
                            <div className="sensor-info">
                                <span className="sensor-label">Phosphorus</span>
                                <span className="sensor-value">{formatValue(data.npk?.phosphorus, 'ppm')}</span>
                            </div>
                        </div>

                        <div className="sensor-card npk potassium">
                            <div className="sensor-icon">K</div>
                            <div className="sensor-info">
                                <span className="sensor-label">Potassium</span>
                                <span className="sensor-value">{formatValue(data.npk?.potassium, 'ppm')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="data-actions">
                <button onClick={getData} className="refresh-button">
                    <span className="refresh-icon">⟳</span>
                    Refresh Data
                </button>
            </div>
        </div>
    );
};

export default Details;