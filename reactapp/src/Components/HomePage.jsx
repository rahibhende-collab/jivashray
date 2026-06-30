import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AdminNavbar from '../AdminComponents/AdminNavbar';
import UserNavbar from '../UserComponents/UserNavbar';
import homeBg from '../Assets/HomeBg.jpg';
import './HomePage.css';

const HomePage = () => {

    const { role } = useSelector((state) => state.user);
    const navigate = useNavigate();

    const handleExplore = () => {
        if (role === 'admin') {
            navigate('/admin/view-animals');
        } else {
            navigate('/user/view-animals');
        }
    };

    const handleLearnMore = () => {
        const contactSection = document.getElementById('contact-us-section');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="homepage-container">

            {role === 'admin' ? <AdminNavbar /> : <UserNavbar />}

            <section
                className="hero-section"
                style={{ backgroundImage: `url(${homeBg})` }}
            >

                <div className="hero-overlay"></div>

                <div className="hero-card">

                    <h1 className="hero-title">
                        Welcome to <span>Jivashray</span>
                    </h1>

                    <p className="hero-description">
                        Open your heart to a furry friend in need of love and care.
                        Browse our adoptable pets, learn their unique stories, and discover your new best friend.
                        Jivasraya makes pet adoption simple, safe, and rewarding.
                    </p>

                    <div className="hero-buttons">
                        <button className="primary-btn" onClick={handleExplore}>Explore Animals</button>
                        <button className="secondary-btn" onClick={handleLearnMore}>Learn More</button>
                    </div>

                    <div className="contact-box" id="contact-us-section">

                        <h3>Contact Us</h3>

                        <p>Email: info@jivasraya.com</p>
                        <p>Phone: +1 800 123 4567</p>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default HomePage;