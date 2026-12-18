import React, {useState} from "react";
import axios from "axios";
import {Link,useNavigate} from "react-router-dom";

function Register(){

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");

    const handleRegister = async(e)=>{
        e.preventDefault();
        setError("");

        if (password !== confirmPassword){
            setError("password do not match");
            return ;
        }

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/api/accounts/register/",

                {
                    username :username,
                    email : email,
                    password : password,
                }
            );

            alert(response.data.message);
            navigate("/login");
        
        }catch (error){
            console.log("Registration error:",error.response?.data);

            const errorData = error.response?.data;
            
            if (errorData){
                const firstError = Object.values(errorData)[0];
                setError(Array.isArray(firstError) ? firstError[0] : firstError);
            
            } else{
                setError("Unable to connect to the server");
            }
        }
    };

    return(
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <h2 className="text-center mb-4">
                        Create MiniShop Account
                    </h2>

                    <form onSubmit ={handleRegister}>

                        <input 
                        type="text"
                        className="form-control mb-3"
                        placeholder="Enter username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        />

                        <input
                        type='email'
                        className="form-control mb-3"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        />

                        <input 
                        type="password"
                        className="form-control mb-3"
                        placeholder="Enter Password (Minimum 8 Characters)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        required
                        />

                        <input
                        type="password"
                        className="form-control mb-3"
                        placeholder="Confirm Password"
                        value ={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        />

                        {error && (
                            <p className='text-danger'>{error}</p>
                        )}

                        <button
                          type="submit"
                          className="btn btn-primary w-100">
                            Register
                          </button>

                    </form>

                    <p className="text-center mt-3">
                        Alredy have an account?{" "}
                        <Link to ="/login"> Login Here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register;