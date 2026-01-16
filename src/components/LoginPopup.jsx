import React, { useState } from 'react'
import './LoginPopup.css'
import arrow_icon from '../../arrow_icon.png'

const LoginPopup = ({ setShowLogin }) => {
    const [currState, setCurrState] = useState("Sign Up")

    // This function simulates the "Success" and opens the home page
    const onEntry = (event) => {
        event.preventDefault();
        setShowLogin(false); // Closes the popup
        window.scrollTo(0,0); // Scrolls to top of Home page
    }

    return (
        <div className='login-popup'>
            <form onSubmit={onEntry} className="login-popup-container">
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={arrow_icon} alt="close" />
                </div>
                <div className="login-popup-inputs">
                    {currState === "Login" ? null : (
                        <input type="text" placeholder='Your name' required />
                    )}
                    <input type="email" placeholder='Your email' required />
                    <input type="password" placeholder='Password' required />
                </div>
                
                <button type="submit">
                    {currState === "Sign Up" ? "Create account" : "Login"}
                </button>

                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By continuing, I agree to the terms of use & privacy policy.</p>
                </div>

                {currState === "Login" ? (
                    <p>New to Cryptoplace? <span onClick={() => setCurrState("Sign Up")}>Click here</span></p>
                ) : (
                    <p>Already have an account? <span onClick={() => setCurrState("Login")}>Login here</span></p>
                )}
            </form>
        </div>
    )
}

export default LoginPopup