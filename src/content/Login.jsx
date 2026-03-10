import React, { useState } from 'react'
import styled from 'styled-components';

const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handel(event) {

        event.preventDefault();
        console.log(email,password);

        //reset form
        setEmail('');
        setPassword('');
    }

    return (
        <StyledWrapper>
      <div className="container-wrapper">
        <form className="form" onSubmit={handel}>
          <h1 className="form-title">Welcome Back</h1>
          <p className="form-subtitle">Sign in to your account</p>
          
          <div className="flex-column">
            <label>Email Address</label>
          </div>
          <div className="inputForm">
            <svg xmlns="http://www.w3.org/2000/svg" width={20} viewBox="0 0 32 32" height={20}><g data-name="Layer 3" id="Layer_3"><path d="m30.853 13.87a15 15 0 0 0 -29.729 4.082 15.1 15.1 0 0 0 12.876 12.918 15.6 15.6 0 0 0 2.016.13 14.85 14.85 0 0 0 7.715-2.145 1 1 0 1 0 -1.031-1.711 13.007 13.007 0 1 1 5.458-6.529 2.149 2.149 0 0 1 -4.158-.759v-10.856a1 1 0 0 0 -2 0v1.726a8 8 0 1 0 .2 10.325 4.135 4.135 0 0 0 7.83.274 15.2 15.2 0 0 0 .823-7.455zm-14.853 8.13a6 6 0 1 1 6-6 6.006 6.006 0 0 1 -6 6z" /></g></svg>
            <input placeholder="Enter your email" className="input" type="text" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="flex-column">
            <label>Password</label>
          </div>
          <div className="inputForm">
            <svg xmlns="http://www.w3.org/2000/svg" width={20} viewBox="-64 0 512 512" height={20}><path d="m336 512h-288c-26.453125 0-48-21.523438-48-48v-224c0-26.476562 21.546875-48 48-48h288c26.453125 0 48 21.523438 48 48v224c0 26.476562-21.546875 48-48 48zm-288-288c-8.8125 0-16 7.167969-16 16v224c0 8.832031 7.1875 16 16 16h288c8.8125 0 16-7.167969 16-16v-224c0-8.832031-7.1875-16-16-16zm0 0" /><path d="m304 224c-8.832031 0-16-7.167969-16-16v-80c0-52.929688-43.070312-96-96-96s-96 43.070312-96 96v80c0 8.832031-7.167969 16-16 16s-16-7.167969-16-16v-80c0-70.59375 57.40625-128 128-128s128 57.40625 128 128v80c0 8.832031-7.167969 16-16 16zm0 0" /></svg>        
            <input placeholder="Enter your password" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <div className="flex-row">
            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <span className="forgot-link">Forgot password?</span>
          </div>

          <button className="button-submit" type='submit'>Sign In</button>

          <p className="p">Don't have an account? <span className="span-signup">Sign Up</span></p>
          
          <div className="divider">
            <span>Or continue with</span>
          </div>

          <div className="flex-row social-buttons">
            <button className="btn google" type="button">
              <svg xmlSpace="preserve" style={{enableBackground: 'new 0 0 512 512'}} viewBox="0 0 512 512" y="0px" x="0px" xmlnsXlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" id="Layer_1" width={20} version="1.1">
                <path d="M113.47,309.408L95.648,375.94l-65.139,1.378C11.042,341.211,0,299.9,0,256
        	c0-42.451,10.324-82.483,28.624-117.732h0.014l57.992,10.632l25.404,57.644c-5.317,15.501-8.215,32.141-8.215,49.456
        	C103.821,274.792,107.225,292.797,113.47,309.408z" style={{fill: '#FBBB00'}} />
                <path d="M507.527,208.176C510.467,223.662,512,239.655,512,256c0,18.328-1.927,36.206-5.598,53.451
        	c-12.462,58.683-45.025,109.925-90.134,146.187l-0.014-0.014l-73.044-3.727l-10.338-64.535
        	c29.932-17.554,53.324-45.025,65.646-77.911h-136.89V208.176h138.887L507.527,208.176L507.527,208.176z" style={{fill: '#518EF8'}} />
                <path d="M416.253,455.624l0.014,0.014C372.396,490.901,316.666,512,256,512
        	c-97.491,0-182.252-54.491-225.491-134.681l82.961-67.91c21.619,57.698,77.278,98.771,142.53,98.771
        	c28.047,0,54.323-7.582,76.87-20.818L416.253,455.624z" style={{fill: '#28B446'}} />
                <path d="M419.404,58.936l-82.933,67.896c-23.335-14.586-50.919-23.012-80.471-23.012
        	c-66.729,0-123.429,42.957-143.965,102.724l-83.397-68.276h-0.014C71.23,56.123,157.06,0,256,0
        	C318.115,0,375.068,22.126,419.404,58.936z" style={{fill: '#F14336'}} />
              </svg>
              Google 
            </button>
            <button className="btn apple" type="button">
              <svg xmlSpace="preserve" style={{enableBackground: 'new 0 0 22.773 22.773'}} viewBox="0 0 22.773 22.773" y="0px" x="0px" xmlnsXlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" id="Capa_1" width={20} height={20} version="1.1"> <g> <g> <path d="M15.769,0c0.053,0,0.106,0,0.162,0c0.13,1.606-0.483,2.806-1.228,3.675c-0.731,0.863-1.732,1.7-3.351,1.573 c-0.108-1.583,0.506-2.694,1.25-3.561C13.292,0.879,14.557,0.16,15.769,0z" /> <path d="M20.67,16.716c0,0.016,0,0.03,0,0.045c-0.455,1.378-1.104,2.559-1.896,3.655c-0.723,0.995-1.609,2.334-3.191,2.334 c-1.367,0-2.275-0.879-3.676-0.903c-1.482-0.024-2.297,0.735-3.652,0.926c-0.155,0-0.31,0-0.462,0 c-0.995-0.144-1.798-0.932-2.383-1.642c-1.725-2.098-3.058-4.808-3.306-8.276c0-0.34,0-0.679,0-1.019 c0.105-2.482,1.311-4.5,2.914-5.478c0.846-0.52,2.009-0.963,3.304-0.765c0.555,0.086,1.122,0.276,1.619,0.464 c0.471,0.181,1.06,0.502,1.618,0.485c0.378-0.011,0.754-0.208,1.135-0.347c1.116-0.403,2.21-0.865,3.652-0.648 c1.733,0.262,2.963,1.032,3.723,2.22c-1.466,0.933-2.625,2.339-2.427,4.74C17.818,14.688,19.086,15.964,20.67,16.716z" /> </g></g></svg>
              Apple 
            </button>
          </div>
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
    gap: 15px;
    background-color: #ffffff;
    padding: 45px;
    width: 100%;
    max-width: 450px;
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
    font-size: 28px;
    font-weight: 700;
    color: #151717;
    margin: 0 0 5px 0;
    text-align: center;
  }

  .form-subtitle {
    font-size: 14px;
    color: #8b8d91;
    text-align: center;
    margin: 0 0 20px 0;
  }

  ::placeholder {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    color: #b0b3b9 !important;
  }

  .flex-column > label {
    color: #151717;
    font-weight: 600;
    font-size: 14px;
    margin-bottom: 5px;
  }

  .inputForm {
    border: 2px solid #e8ecf1;
    border-radius: 12px;
    height: 55px;
    display: flex;
    align-items: center;
    padding-left: 15px;
    transition: all 0.3s ease;
    background-color: #f7f9fc;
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
  }

  .input {
    margin-left: 12px;
    border-radius: 10px;
    border: none;
    width: 100%;
    height: 100%;
    background: transparent;
    color: #151717;
    font-size: 15px;
    font-weight: 500;
  }

  .input:focus {
    outline: none;
  }

  .flex-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    justify-content: space-between;
  }

  .remember-me {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .remember-me input[type="checkbox"] {
    width: 18px;
    height: 18px;
    cursor: pointer;
    accent-color: #667eea;
  }

  .remember-me label {
    font-size: 14px;
    color: #151717;
    font-weight: 500;
    cursor: pointer;
  }

  .forgot-link {
    font-size: 14px;
    color: #667eea;
    font-weight: 600;
    cursor: pointer;
    transition: color 0.2s ease;
  }

  .forgot-link:hover {
    color: #764ba2;
    text-decoration: underline;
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
  }

  .button-submit:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
  }

  .button-submit:active {
    transform: translateY(0);
  }

  .p {
    text-align: center;
    color: #8b8d91;
    font-size: 14px;
    margin: 10px 0;
  }

  .span-signup {
    color: #667eea;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .span-signup:hover {
    color: #764ba2;
    text-decoration: underline;
  }

  .divider {
    display: flex;
    align-items: center;
    margin: 15px 0;
    gap: 10px;
    color: #b0b3b9;
    font-size: 13px;
  }

  .divider::before,
  .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background-color: #e8ecf1;
  }

  .social-buttons {
    gap: 12px !important;
    margin-top: 5px;
  }

  .btn {
    flex: 1;
    height: 55px;
    border-radius: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 600;
    font-size: 14px;
    gap: 10px;
    border: 2px solid #e8ecf1;
    background-color: #f7f9fc;
    cursor: pointer;
    transition: all 0.3s ease;
    color: #151717;
  }

  .btn:hover {
    border: 2px solid #667eea;
    background-color: #f0f4ff;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
  }

  .btn:active {
    transform: scale(0.98);
  }

  .btn svg {
    width: 20px;
    height: 20px;
  }

  .google:hover {
    background: linear-gradient(135deg, rgba(251, 187, 0, 0.1) 0%, rgba(251, 187, 0, 0.05) 100%);
  }

  .apple:hover {
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.02) 100%);
  }

  @media (max-width: 480px) {
    .form {
      padding: 30px 20px;
      gap: 12px;
    }

    .form-title {
      font-size: 24px;
    }

    .inputForm {
      height: 50px;
    }

    .button-submit {
      height: 50px;
      font-size: 15px;
    }

    .btn {
      height: 50px;
      font-size: 13px;
    }

    .social-buttons {
      flex-direction: column;
    }
  }
`;










export default Login;