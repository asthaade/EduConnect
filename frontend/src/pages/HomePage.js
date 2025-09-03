import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="hero-section">
            <div className="hero-content">
                <h1>Welcome to TeacherConnect</h1>
                <p>
                    The seamless platform for managing teacher profiles.
                    Secure, fast, and built for modern educational institutions.
                </p>
                <div className="hero-buttons">
                    <Link to="/register" className="btn btn-primary">
                        Get Started <i className="fas fa-arrow-right"></i>
                    </Link>
                    <Link to="/login" className="btn btn-secondary">
                        Login Now <i className="fas fa-sign-in-alt"></i>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomePage;