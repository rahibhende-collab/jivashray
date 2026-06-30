import React, { useState, useEffect } from 'react';
import axios from 'axios';
import apiConfig from '../apiConfig';
import { toast } from 'react-toastify';
import { User, Mail, Calendar, Users } from 'lucide-react';
import AdminNavbar from './AdminNavbar';
import './ViewUsers.css';

const ViewUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get(`${apiConfig.baseUrl}/users`);
            setUsers(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching users", error);
            toast.error("Failed to load users list.");
            setLoading(false);
        }
    };

    return (
        <div className="view-users-page">
            <AdminNavbar />
            <div className="view-users-container">
                <div className="view-users-header">
                    <h2>Registered Users</h2>
                    <p>Manage and view all registered users in the platform.</p>
                </div>

                {loading ? (
                    <div className="loading-spinner">Loading users...</div>
                ) : users.length === 0 ? (
                    <div className="no-data-message">
                        <Users size={48} className="no-data-icon" />
                        <p>No users registered yet.</p>
                    </div>
                ) : (
                    <div className="users-grid">
                        {users.map(user => (
                            <div className="user-card" key={user._id}>
                                <div className="user-card-header">
                                    <div className="user-avatar">
                                        <User size={24} />
                                    </div>
                                    <div className="user-info">
                                        <h3>{user.userName}</h3>
                                        <span className="user-role-badge">
                                            {user.userRole.toUpperCase()}
                                        </span>
                                    </div>
                                </div>
                                <div className="user-card-body">
                                    <div className="user-detail-row">
                                        <Mail size={16} />
                                        <span>{user.email}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewUsers;
