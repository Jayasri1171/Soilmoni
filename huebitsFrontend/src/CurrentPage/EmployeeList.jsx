import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './UsersList.css';

const UsersList = ({ onClick, selectedUserId }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function getUsersData() {
        try {
            setLoading(true);
            setError(null);
            const response = await axios.get("http://localhost:3000/user/users");
            console.log(response);
            setUsers(response.data);
        } catch (error) {
            console.error("Error fetching users:", error);
            setError("Failed to load users. Please try again later.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getUsersData();
    }, []);

    const formatAddress = (address) => {
        if (!address) return 'No address provided';
        return address.length > 40 ? address.substring(0, 40) + '...' : address;
    };

    if (loading) {
        return (
            <div className="users-list-container">
                <div className="loader-container">
                    <div className="loader"></div>
                    <p>Loading users...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="users-list-container">
                <div className="error-container">
                    <div className="error-icon">⚠️</div>
                    <p className="error-message">{error}</p>
                    <button onClick={getUsersData} className="retry-button">
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="users-list-container">
            {users.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">👥</div>
                    <p className="empty-text">No users found</p>
                </div>
            ) : (
                <div className="users-grid">
                    {users.map((element) => (
                        <div 
                            key={element._id}
                            className={`user-card ${selectedUserId === element._id ? 'selected' : ''}`}
                            onClick={() => { onClick(element._id); }}
                        >
                            <div className="user-avatar">
                                {element.userEmail ? element.userEmail[0].toUpperCase() : 'U'}
                            </div>
                            <div className="user-info">
                                <h3 className="user-email">{element.userEmail || 'No email'}</h3>
                                <p className="user-address">
                                    <span className="address-icon">📍</span>
                                    {formatAddress(element.address)}
                                </p>
                                <div className="user-meta">
                                    <span className="user-id">ID: {element._id?.substring(0, 8)}...</span>
                                </div>
                            </div>
                            <div className="user-select-indicator">
                                <div className={`select-dot ${selectedUserId === element._id ? 'active' : ''}`}></div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UsersList;