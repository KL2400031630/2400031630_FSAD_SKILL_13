import React, { useState, useEffect } from 'react';

const Home = () => {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState('');
    const apiUrl = import.meta.env.VITE_API_URL;

    const fetchStudents = async () => {
        try {
            const response = await fetch(`${apiUrl}/students`);
            const data = await response.json();
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const addStudent = async (e) => {
        e.preventDefault();
        if (!name) return;
        try {
            const response = await fetch(`${apiUrl}/students`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name }),
            });
            if (response.ok) {
                setName('');
                fetchStudents();
            }
        } catch (error) {
            console.error('Error adding student:', error);
        }
    };

    const deleteStudent = async (id) => {
        try {
            const response = await fetch(`${apiUrl}/students/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                fetchStudents();
            }
        } catch (error) {
            console.error('Error deleting student:', error);
        }
    };

    const updateStudent = async (id) => {
        const newName = prompt('Enter new name:');
        if (!newName) return;
        try {
            const response = await fetch(`${apiUrl}/students/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: newName }),
            });
            if (response.ok) {
                fetchStudents();
            }
        } catch (error) {
            console.error('Error updating student:', error);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h1>Students List</h1>
            <form onSubmit={addStudent}>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter student name"
                />
                <button type="submit">Add Student</button>
            </form>
            <ul>
                {students.map((student) => (
                    <li key={student.id} style={{ margin: '10px 0' }}>
                        {student.name}
                        <button onClick={() => updateStudent(student.id)} style={{ marginLeft: '10px' }}>Edit</button>
                        <button onClick={() => deleteStudent(student.id)} style={{ marginLeft: '10px' }}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Home;
