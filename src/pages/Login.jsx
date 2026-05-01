import React, { useState } from 'react';
import axios from 'axios';

const Login =() =>{
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => { 
        try{
            const response = axios.post('http://localhost:5000/api/login', {
                username,
                password
            });
            localStorage.setItem('token', response.data.token);
            alert('Login successful!');
            window.location.href = "/dashboard";
        } catch (error) {
            console.error('Login error:', error);
            alert('Login failed. Please check your credentials and try again.');
        }
    };

    return(
        <div>
            <h1>Login Page</h1>
            <form>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" required onChange={(e) => setUsername(e.target.value)}/>
                <br />
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" required onChange={(e) => setPassword(e.target.value)}/>
                <br />
                <button type="submit" onClick={handleSubmit}>Login</button>    

                <label htmlFor="register">Don't have an account?</label>
                <button type="button" onClick={() => window.location.href = "/register"}>Register</button>
                <label htmlFor="forgot-password">Forgot password?</label>
                <button type='button' onClick={() => window.location.href = "/forgot-password"}>Reset Password</button>

                


            </form>
        </div>
    )
}

export default Login;