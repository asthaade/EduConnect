import { useEffect, useState } from 'react';
import api from '../api/api';
import './DataTable.css';

const Profile = () => {
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get('/teachers/me');
                setProfile(res.data);
            } catch (err) {
                console.error('Could not fetch profile');
            }
        };
        fetchProfile();
    }, []);

    if (!profile) {
        return <div className="page-container">Loading...</div>;
    }

    return (
        <div className="page-container">
            <h2>My Profile</h2>
            <div className="profile-details">
                <h3>User Information</h3>
                <p><strong>First Name:</strong> {profile.user.firstName}</p>
                <p><strong>Last Name:</strong> {profile.user.lastName}</p>
                <p><strong>Email:</strong> {profile.user.email}</p>
                <hr/>
                <h3>Teacher Information</h3>
                <p><strong>University:</strong> {profile.teacher.universityName}</p>
                <p><strong>Gender:</strong> {profile.teacher.gender}</p>
                <p><strong>Year Joined:</strong> {profile.teacher.yearJoined}</p>
            </div>
        </div>
    );
};

export default Profile;