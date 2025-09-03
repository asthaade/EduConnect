import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/api';
import './AuthForm.css';

const Register = ({ setIsAuthenticated }) => {
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', password: '',
        universityName: '', gender: 'Male', yearJoined: ''
    });
    const navigate = useNavigate();

    const { firstName, lastName, email, password, universityName, gender, yearJoined } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/register', formData);
            localStorage.setItem('token', res.data.token);
            setIsAuthenticated(true);
            navigate('/dashboard');
        } catch (err) {
            console.error(err.response.data);
            alert('Registration Failed: ' + err.response.data.msg);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={onSubmit}>
                <h2>Register Teacher</h2>
                <input type="text" placeholder="First Name" name="firstName" value={firstName} onChange={onChange} required />
                <input type="text" placeholder="Last Name" name="lastName" value={lastName} onChange={onChange} required />
                <input type="email" placeholder="Email Address" name="email" value={email} onChange={onChange} required />
                <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} minLength="6" required />
                <input type="text" placeholder="University Name" name="universityName" value={universityName} onChange={onChange} required />
                <select name="gender" value={gender} onChange={onChange}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
                <input type="number" placeholder="Year Joined" name="yearJoined" value={yearJoined} onChange={onChange} required />
                <button type="submit">Register
                    <i className="fas fa-user-plus"></i>
                </button>
            </form>
        </div>
    );
};

export default Register;