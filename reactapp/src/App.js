import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

// Generic Configs
import PrivateRoute from './Components/PrivateRoute';
import ErrorPage from './Components/ErrorPage';

// Auth & Public Components
import Login from './Components/Login';
import Signup from './Components/Signup';
import ForgotPassword from './Components/ForgotPassword';
import HomePage from './Components/HomePage';

// Admin Components
import AdminNavbar from './AdminComponents/AdminNavbar';
import Dashboard from './AdminComponents/Dashboard';
import AddAnimal from './AdminComponents/AddAnimal';
import ViewAnimal from './AdminComponents/ViewAnimal';
import OrdersPlaced from './AdminComponents/OrdersPlaced';
import ViewReviews from './AdminComponents/ViewReviews';
import ViewUsers from './AdminComponents/ViewUsers';

// User Components
import UserNavbar from './UserComponents/UserNavbar';
import UserViewAnimal from './UserComponents/UserViewAnimal';
import AddReview from './UserComponents/AddReview';
import MyReviews from './UserComponents/MyReviews';
import Checkout from './UserComponents/Checkout';
import MyOrders from './UserComponents/MyOrders';

const App = () => {
    return (
        <BrowserRouter>
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Protected Routes */}
                <Route path="/" element={<PrivateRoute><HomePage /></PrivateRoute>} />

                {/* Admin Routes */}
                <Route path="/admin/dashboard" element={<PrivateRoute role="admin"><Dashboard /></PrivateRoute>} />
                <Route path="/admin/add-animal" element={<PrivateRoute role="admin"><AddAnimal /></PrivateRoute>} />
                <Route path="/admin/edit-animal/:id" element={<PrivateRoute role="admin"><AddAnimal /></PrivateRoute>} />
                <Route path="/admin/view-animals" element={<PrivateRoute role="admin"><ViewAnimal /></PrivateRoute>} />
                <Route path="/admin/orders" element={<PrivateRoute role="admin"><OrdersPlaced /></PrivateRoute>} />
                <Route path="/admin/reviews" element={<PrivateRoute role="admin"><ViewReviews /></PrivateRoute>} />
                <Route path="/admin/users" element={<PrivateRoute role="admin"><ViewUsers /></PrivateRoute>} />

                {/* User Routes */}
                <Route path="/user/home" element={<PrivateRoute role="user"><HomePage /></PrivateRoute>} />
                <Route path="/user/view-animals" element={<PrivateRoute role="user"><UserViewAnimal /></PrivateRoute>} />
                <Route path="/user/add-review/:animalId" element={<PrivateRoute role="user"><AddReview /></PrivateRoute>} />
                <Route path="/user/my-reviews" element={<PrivateRoute role="user"><MyReviews /></PrivateRoute>} />
                <Route path="/user/checkout" element={<PrivateRoute role="user"><Checkout /></PrivateRoute>} />
                <Route path="/user/my-orders" element={<PrivateRoute role="user"><MyOrders /></PrivateRoute>} />

                {/* Fallback Error Route */}
                <Route path="*" element={<ErrorPage />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
