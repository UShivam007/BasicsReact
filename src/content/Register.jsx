import React, { useState } from 'react'
import styled from 'styled-components';

const Register = () => {

    const obj = {
        name: '',
        email: '',
        password: '',
        address: '',
        city: '',
        phone: '',
        nationality: ''
    }

    const [formData, setformData] = useState(obj);

    const [error, setError] = useState({
        nameErr: '',
        emailErr: '',
    });

    const handelInput = (e) => {
        const { name, value } = e.target;
        setformData({
            ...formData,
            [name]: value,
        })
    }

    const handleForm = (e) => {
        e.preventDefault();
        console.log("Submitted Data: ", formData);
        alert("Form submitted successfully!");
        
        if(error.nameErr === '' || error.emailErr === ''){
            error.nameErr = 'Pls! Enter Your Name';
            error.emailErr = 'Pls! Enter Your Email';
        }

        // Reset form
        setformData({
            name: "",
            email: "",
            password: "",
            address: "",
            city: "",
            phone: "",
            nationality: ""
        });
    };

    return (      
        <StyledWrapper>
            <div className="container-wrapper">
                <form className="form" noValidate onSubmit={handleForm}>
                    <h1 className="form-title">Create Account</h1>
                    <p className="form-subtitle">Join us today and get started</p>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Full Name</label>
                            <div className="inputForm">
                                <svg xmlns="http://www.w3.org/2000/svg" width={20} viewBox="0 0 24 24" height={20} fill="none" stroke="currentColor">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                                <input type="text" placeholder="Enter your full name" name='name' value={formData.name} onChange={(e) => { handelInput(e) }} required />
                            </div>
                            {error.nameErr !== '' && <p className="error-text">{error.nameErr}</p>}
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <div className="inputForm">
                                <svg xmlns="http://www.w3.org/2000/svg" width={20} viewBox="0 0 32 32" height={20}><g data-name="Layer 3" id="Layer_3"><path d="m30.853 13.87a15 15 0 0 0 -29.729 4.082 15.1 15.1 0 0 0 12.876 12.918 15.6 15.6 0 0 0 2.016.13 14.85 14.85 0 0 0 7.715-2.145 1 1 0 1 0 -1.031-1.711 13.007 13.007 0 1 1 5.458-6.529 2.149 2.149 0 0 1 -4.158-.759v-10.856a1 1 0 0 0 -2 0v1.726a8 8 0 1 0 .2 10.325 4.135 4.135 0 0 0 7.83.274 15.2 15.2 0 0 0 .823-7.455zm-14.853 8.13a6 6 0 1 1 6-6 6.006 6.006 0 0 1 -6 6z" /></g></svg>
                                <input type="email" placeholder="Enter your email" name='email' value={formData.email} onChange={(e) => { handelInput(e) }} required />
                            </div>
                            {error.emailErr !== '' && <p className="error-text">{error.emailErr}</p>}
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Password</label>
                            <div className="inputForm">
                                <svg xmlns="http://www.w3.org/2000/svg" width={20} viewBox="-64 0 512 512" height={20}><path d="m336 512h-288c-26.453125 0-48-21.523438-48-48v-224c0-26.476562 21.546875-48 48-48h288c26.453125 0 48 21.523438 48 48v224c0 26.476562-21.546875 48-48 48zm-288-288c-8.8125 0-16 7.167969-16 16v224c0 8.832031 7.1875 16 16 16h288c8.8125 0 16-7.167969 16-16v-224c0-8.832031-7.1875-16-16-16zm0 0" /><path d="m304 224c-8.832031 0-16-7.167969-16-16v-80c0-52.929688-43.070312-96-96-96s-96 43.070312-96 96v80c0 8.832031-7.167969 16-16 16s-16-7.167969-16-16v-80c0-70.59375 57.40625-128 128-128s128 57.40625 128 128v80c0 8.832031-7.167969 16-16 16zm0 0" /></svg>
                                <input type="password" placeholder="Create a password" name='password' value={formData.password} onChange={(e) => { handelInput(e) }} required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <div className="inputForm">
                                <svg xmlns="http://www.w3.org/2000/svg" width={20} viewBox="0 0 24 24" height={20} fill="none" stroke="currentColor">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                </svg>
                                <input type="tel" placeholder="Enter phone number" name='phone' value={formData.phone} onChange={(e) => { handelInput(e) }} required />
                            </div>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Address</label>
                            <div className="inputForm">
                                <svg xmlns="http://www.w3.org/2000/svg" width={20} viewBox="0 0 24 24" height={20} fill="none" stroke="currentColor">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                    <circle cx="12" cy="10" r="3"></circle>
                                </svg>
                                <input type="text" placeholder="Enter your address" name='address' value={formData.address} onChange={(e) => { handelInput(e) }} required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>City</label>
                            <div className="inputForm">
                                <svg xmlns="http://www.w3.org/2000/svg" width={20} viewBox="0 0 24 24" height={20} fill="none" stroke="currentColor">
                                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                                </svg>
                                <input type="text" placeholder="Enter your city" name='city' value={formData.city} onChange={(e) => { handelInput(e) }} required />
                            </div>
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label>Nationality</label>
                        <select name='nationality' required value={formData.nationality} onChange={(e) => { handelInput(e) }} className="select-input">
                            <option value="">Select your nationality</option>
                            <option value='Indian'>Indian</option>
                            <option value='American'>American</option>
                            <option value='Canadian'>Canadian</option>
                            <option value='British'>British</option>
                            <option value='Australian'>Australian</option>
                        </select>
                    </div>

                    <button className="button-submit" type="submit">Create Account</button>

                    <p className="form-footer">Already have an account? <span className="login-link">Sign In</span></p>
                </form>
            </div>
        </StyledWrapper>
    )
}

const StyledWrapper = styled.div`
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 20px;

    .container-wrapper {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .form {
        display: flex;
        flex-direction: column;
        gap: 20px;
        background-color: #ffffff;
        padding: 50px;
        width: 100%;
        max-width: 800px;
        border-radius: 20px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3), 0 0 100px rgba(102, 126, 234, 0.15);
        animation: slideUp 0.6s ease-out;
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .form-title {
        font-size: 32px;
        font-weight: 700;
        color: #151717;
        margin: 0 0 5px 0;
        text-align: center;
    }

    .form-subtitle {
        font-size: 15px;
        color: #8b8d91;
        text-align: center;
        margin: 0 0 20px 0;
    }

    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
    }

    .form-group {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .form-group.full-width {
        grid-column: 1 / -1;
    }

    .form-group > label {
        color: #151717;
        font-weight: 600;
        font-size: 14px;
    }

    .inputForm {
        border: 2px solid #e8ecf1;
        border-radius: 12px;
        height: 55px;
        display: flex;
        align-items: center;
        padding: 0 15px;
        transition: all 0.3s ease;
        background-color: #f7f9fc;
        gap: 10px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .inputForm:hover {
        border-color: #d0d8e0;
        background-color: #ffffff;
    }

    .inputForm:focus-within {
        border: 2px solid #667eea;
        background-color: #ffffff;
        box-shadow: 0 4px 16px rgba(102, 126, 234, 0.2);
    }

    .inputForm svg {
        color: #667eea;
        flex-shrink: 0;
        stroke-width: 2;
    }

    .inputForm input {
        flex: 1;
        border: none;
        background: transparent;
        color: #151717;
        font-size: 15px;
        font-weight: 500;
        outline: none;
        font-family: inherit;
    }

    .inputForm input::placeholder {
        color: #b0b3b9;
    }

    .select-input {
        width: 100%;
        height: 55px;
        border: 2px solid #e8ecf1;
        border-radius: 12px;
        padding: 0 15px;
        background-color: #f7f9fc;
        color: #151717;
        font-size: 15px;
        font-weight: 500;
        font-family: inherit;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .select-input:hover {
        border-color: #d0d8e0;
        background-color: #ffffff;
    }

    .select-input:focus {
        outline: none;
        border: 2px solid #667eea;
        background-color: #ffffff;
        box-shadow: 0 4px 16px rgba(102, 126, 234, 0.2);
    }

    .error-text {
        color: #e74c3c;
        font-size: 12px;
        margin: 0;
        font-weight: 500;
    }

    .button-submit {
        margin-top: 10px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border: none;
        color: white;
        font-size: 16px;
        font-weight: 600;
        border-radius: 12px;
        height: 55px;
        width: 100%;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        font-family: inherit;
    }

    .button-submit:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
    }

    .button-submit:active {
        transform: translateY(0);
    }

    .form-footer {
        text-align: center;
        color: #8b8d91;
        font-size: 14px;
        margin: 0;
    }

    .login-link {
        color: #667eea;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
    }

    .login-link:hover {
        color: #764ba2;
        text-decoration: underline;
    }

    @media (max-width: 768px) {
        .form {
            padding: 40px 25px;
            gap: 15px;
        }

        .form-row {
            grid-template-columns: 1fr;
            gap: 15px;
        }

        .form-title {
            font-size: 28px;
        }

        .inputForm,
        .select-input {
            height: 50px;
        }

        .button-submit {
            height: 50px;
            font-size: 15px;
        }
    }

    @media (max-width: 480px) {
        .form {
            padding: 30px 20px;
            gap: 12px;
        }

        .form-title {
            font-size: 24px;
        }

        .form-subtitle {
            font-size: 13px;
        }

        .inputForm {
            padding: 0 12px;
        }

        .inputForm svg {
            width: 18px;
            height: 18px;
        }
    }
`;

export default Register;