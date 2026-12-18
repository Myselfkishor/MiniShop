import React ,{useState,useContext} from 'react';
import axios from 'axios';
import {Link,useNavigate} from "react-router-dom";
import { AuthContext } from '../context/AuthContext';

function Login(){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    
    const navigate = useNavigate();

    const{login} =useContext(AuthContext)

    const handleLogin = async(e)=>{
        e.preventDefault();

        try{
            const response = await axios.post(
                "http://127.0.0.1:8000/api/token/",

                {
                    username : username,
                    password : password
                }
            );

            localStorage.setItem("access", response.data.access);
            localStorage.setItem("refresh", response.data.refresh);

            // alert("LOGIN SUCCESSFULL..!");
            login();
            
            navigate('/');

        } catch(error){
            //  console.log("Login error:", error.response?.data);
            alert("Invalid username or password");
            console.log("Full Login Error:", error);
    console.log("Error Message:", error.message);
    console.log("Error Code:", error.code);
    console.log("Response:", error.response);
        }
    };

    return(

        <div className = "container mt-5">
            <div className = 'row justify-content-center'>
                <div className = 'col-md-5'>
                    <h2 className="text-center mb-4">
                        Login to MiniShop
                    </h2>

                    <form onSubmit={handleLogin}>

                        <input 
                        type="text"
                        className = 'form-control mb-3'
                        placeholder = 'Enter username'
                        value = {username}
                        onChange={(e)=>setUsername(e.target.value)}
                        required
                        />

                        <input 
                        type='password'
                        className='form-control mb-3'
                        placeholder="Enter password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                        />

                        <button type="submit" className='btn btn-primary w-100'>
                            Login
                        </button>

                    </form>
                    <p className="text-center mt-3">
                        Don't have an account?{" "}
                        <Link to="/register">Sign Up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;