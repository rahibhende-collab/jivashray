import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ children, role }) => {
    const { isAuthenticated, role: userRole } = useSelector((state) => state.user);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (role && role !== userRole) {
        // Redirect to their actual home instead of "/" to avoid loops
        return <Navigate to={userRole === 'admin' ? '/admin/dashboard' : '/user/home'} replace />;
    }

    return children;
};

export default PrivateRoute;
