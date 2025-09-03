import { useEffect, useState } from 'react';
import api from '../api/api';
import './DataTable.css';

const Dashboard = () => {
    const [teachers, setTeachers] = useState([]);

    useEffect(() => {
        const fetchTeachers = async () => {
            try {
                const res = await api.get('/teachers');
                setTeachers(res.data);
            } catch (err) {
                console.error('Could not fetch teachers');
            }
        };
        fetchTeachers();
    }, []);

    return (
        <div className="page-container">
            <h2>All Teachers</h2>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>University</th>
                            <th>Year Joined</th>
                            <th>Gender</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teachers.map(teacher => (
                            <tr key={teacher._id}>
                                <td>{teacher.user.firstName}</td>
                                <td>{teacher.user.lastName}</td>
                                <td>{teacher.user.email}</td>
                                <td>{teacher.universityName}</td>
                                <td>{teacher.yearJoined}</td>
                                <td>{teacher.gender}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;