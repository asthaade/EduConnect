import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
    const navigate = useNavigate();

    const onLogout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        navigate('/login');
    };

    const authLinks = (
        <ul>
            <li><Link to="/dashboard"><i className="fas fa-th-large"></i> Dashboard</Link></li>
            <li><Link to="/profile"><i className="fas fa-user"></i> My Profile</Link></li>
            <li><a onClick={onLogout} href="#!"><i className="fas fa-sign-out-alt"></i> Logout</a></li>
        </ul>
    );

    const guestLinks = (
        <ul>
            <li><Link to="/register"><i className="fas fa-user-plus"></i> Register</Link></li>
            <li><Link to="/login"><i className="fas fa-sign-in-alt"></i> Login</Link></li>
        </ul>
    );

    return (
        <nav className="navbar">
            <h1><Link to="/"><i className="fas fa-graduation-cap"></i> TeacherConnect</Link></h1>
            {isAuthenticated ? authLinks : guestLinks}
        </nav>
    );
};

export default Navbar;