import React, { useEffect, useState } from 'react';
import Details from './Details';
import './CurrentPageCombine.css';
import UsersList from './EmployeeList';
import axios from 'axios';
import { toast } from 'react-toastify';

const CurrentPageCombine = () => {
    const [userId, setUserId] = useState(null);
    const [userid, setuserid] = useState(null)
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [updateFormData, setUpdateFormData] = useState({
        ph: '',
        moisture: '',
        humidity: '',
        nutrientLevel: '',
        nitrogen: '',
        phosphorus: '',
        potassium: '',
        temperature: '',
        date: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        handleToken();
    }, [])

    const handleToken = () => {
        const token = localStorage.getItem("token");
        setuserid(token);
        setUserId(token);
    };

    const changeUserId = (data) => {
        setUserId(data);
    };

    const handleManualUpdate = () => {
        setIsUpdateModalOpen(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUpdateFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleNpkChange = (e) => {
        const { name, value } = e.target;
        setUpdateFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmitUpdate = async (e) => {
        e.preventDefault();

        if (!userid) {
            alert('Please select a user first');
            return;
        }

        const updateData = {
            userId: userid,
            ph: parseFloat(updateFormData.ph) || 0,
            moisture: parseFloat(updateFormData.moisture) || 0,
            humidity: parseFloat(updateFormData.humidity) || 0,
            nutrientLevel: parseFloat(updateFormData.nutrientLevel) || 0,
            npk: {
                nitrogen: parseFloat(updateFormData.nitrogen) || 0,
                phosphorus: parseFloat(updateFormData.phosphorus) || 0,
                potassium: parseFloat(updateFormData.potassium) || 0
            },
            temperature: parseFloat(updateFormData.temperature) || 0,
            date: updateFormData.date
        };

        try {
            // Here you would typically make an API call
            console.log('Updating data for user:', userId, updateData);
            const response = await axios.post("http://localhost:3000/data/generate-manual-data", updateData);
            toast.success("updated Succesfully");
            // For demonstration, we'll just show an alert
            alert(`Data submitted for user ${userId}:\n${JSON.stringify(updateData, null, 2)}`);

            // Reset form and close modal
            setUpdateFormData({
                ph: '',
                moisture: '',
                humidity: '',
                nutrientLevel: '',
                nitrogen: '',
                phosphorus: '',
                potassium: '',
                temperature: '',
                date: new Date().toISOString().split('T')[0]
            });
            setIsUpdateModalOpen(false);
        } catch (error) {
            console.error('Error updating data:', error);
            toast.warn("Failed to Update the Data");
        }
    };

    const handleCloseModal = () => {
        setIsUpdateModalOpen(false);
        // Reset form
        setUpdateFormData({
            ph: '',
            moisture: '',
            humidity: '',
            nutrientLevel: '',
            nitrogen: '',
            phosphorus: '',
            potassium: '',
            temperature: '',
            date: new Date().toISOString().split('T')[0]
        });
    };

    const handleAutoUpdate = async () => {
        try {
            const response = await axios.post("http://localhost:3000/data/generate-random-data", { userId: userid });
            if (response) {
                toast.success("Automtic update")
            }
        }
        catch (error) {
            toast.warn("no auto update")
        }
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>User Dashboard</h1>
                <p>Click on a user to view their sensor data</p>
                <div style={{gap:10,display:"flex",justifyContent:"center"}}>
                <button
                    className="manual-update-btn"
                    onClick={handleManualUpdate}
                    disabled={!userid}
                >
                    📝 Update Data Manually
                </button>
                <button
                    className="manual-update-btn"
                    onClick={handleAutoUpdate}
                    disabled={!userid}
                >
                    📝 Update Data auto
                </button>
                </div>
            </div>

            <div className="dashboard-content">
                <div className="details-section">
                    <div className="section-header">
                        <h2>Sensor Data Details</h2>
                        <span className="section-subtitle">
                            {userId ? `Viewing data for User ID: ${userId}` : 'Select a user to view data'}
                        </span>
                    </div>
                    <Details userId={userId} />
                </div>

                <div className="users-section">
                    <div className="section-header">
                        <h2>Users List</h2>
                        <span className="section-subtitle">Click to select</span>
                    </div>
                    <UsersList onClick={changeUserId} selectedUserId={userId} />
                </div>
            </div>

            {/* Update Modal */}
            {isUpdateModalOpen && (
                <div className="modal-overlay">
                    <div className="update-modal">
                        <div className="modal-header">
                            <h3>📝 Update Sensor Data</h3>
                            <button className="close-modal" onClick={handleCloseModal}>×</button>
                        </div>

                        <form onSubmit={handleSubmitUpdate} className="update-form">
                            <div className="form-group">
                                <label>pH Level</label>
                                <input
                                    type="number"
                                    name="ph"
                                    value={updateFormData.ph}
                                    onChange={handleInputChange}
                                    placeholder="Enter pH level"
                                    step="0.1"
                                    min="0"
                                    max="14"
                                />
                            </div>

                            <div className="form-group">
                                <label>Moisture (%)</label>
                                <input
                                    type="number"
                                    name="moisture"
                                    value={updateFormData.moisture}
                                    onChange={handleInputChange}
                                    placeholder="Enter moisture percentage"
                                    step="0.1"
                                    min="0"
                                    max="100"
                                />
                            </div>

                            <div className="form-group">
                                <label>Humidity (%)</label>
                                <input
                                    type="number"
                                    name="humidity"
                                    value={updateFormData.humidity}
                                    onChange={handleInputChange}
                                    placeholder="Enter humidity percentage"
                                    step="0.1"
                                    min="0"
                                    max="100"
                                />
                            </div>

                            <div className="form-group">
                                <label>Nutrient Level</label>
                                <input
                                    type="number"
                                    name="nutrientLevel"
                                    value={updateFormData.nutrientLevel}
                                    onChange={handleInputChange}
                                    placeholder="Enter nutrient level"
                                    step="0.1"
                                    min="0"
                                />
                            </div>

                            <div className="form-group">
                                <label>Temperature (°C)</label>
                                <input
                                    type="number"
                                    name="temperature"
                                    value={updateFormData.temperature}
                                    onChange={handleInputChange}
                                    placeholder="Enter temperature"
                                    step="0.1"
                                    min="-50"
                                    max="100"
                                />
                            </div>

                            <div className="npk-section">
                                <h4>NPK Values (ppm)</h4>
                                <div className="npk-inputs">
                                    <div className="form-group">
                                        <label>Nitrogen (N)</label>
                                        <input
                                            type="number"
                                            name="nitrogen"
                                            value={updateFormData.nitrogen}
                                            onChange={handleNpkChange}
                                            placeholder="Enter nitrogen level"
                                            step="1"
                                            min="0"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Phosphorus (P)</label>
                                        <input
                                            type="number"
                                            name="phosphorus"
                                            value={updateFormData.phosphorus}
                                            onChange={handleNpkChange}
                                            placeholder="Enter phosphorus level"
                                            step="1"
                                            min="0"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Potassium (K)</label>
                                        <input
                                            type="number"
                                            name="potassium"
                                            value={updateFormData.potassium}
                                            onChange={handleNpkChange}
                                            placeholder="Enter potassium level"
                                            step="1"
                                            min="0"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={updateFormData.date}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={handleCloseModal}>
                                    Cancel
                                </button>
                                <button type="submit" className="submit-btn">
                                    Update Data
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CurrentPageCombine;