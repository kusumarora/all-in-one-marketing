import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { read, write } from '../utils/localStorage';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        const users = read('users', []);
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            write('loggedInUser', user);
            navigate('/');
        } else {
            alert('Invalid credentials');
        }
    };

    const handleRegister = () => {
        if (!email || !password) return alert('Provide email & password');

        const users = read('users', []);

        if (users.find(u => u.email === email))
            return alert('User already exists');

        const newUser = { email, password };
        users.push(newUser);

        write('users', users);
        write('loggedInUser', newUser);

        navigate('/');
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-6">
                    <div className="card p-4">

                        <h5>Login</h5>

                        <form onSubmit={handleLogin}>

                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                />
                            </div>

                            <div className="d-flex justify-content-between">
                                <button className="btn btn-primary" type="submit">
                                    Login
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={handleRegister}
                                >
                                    Register
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            </div>
        </div>
    );
}
