import React, { useState } from 'react'
import './Css/Register.css';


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

    const [error,setError] = useState({
        nameErr :'',
        emailErr :'',
    });


    const handelInput = (e) => {
        const { name, value } = e.target;
        // console.log(e.target);
        console.dir(e.target);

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
        <div className='mx-auto bg-warning bg-gradient align-content-center' style={{height:"500px", width:'600px'}}>
            <form className="form-container" noValidate onSubmit={handleForm}>

                <div className="form-group">
                    <label>Name :</label>
                    <input type="text" placeholder="Enter your name" name='name' value={formData.name} onChange={(e) => { handelInput(e) }} />
                    {error.nameErr !=='' && <p style={{color:'red'}}>{error.nameErr}</p>}
                </div>

                <div className="form-group">
                    <label>Email :</label>
                    <input type="email" placeholder="Enter your email" name='email' value={formData.email} onChange={(e) => { handelInput(e) }} />
                    {error.emailErr !=='' && <p style={{color:'red'}}>{error.emailErr}</p>}
                </div>

                <div className="form-group">
                    <label>Password : </label>
                    <input type="password" placeholder="Enter password" name='password' value={formData.password} onChange={(e) => { handelInput(e) }} />
                </div>

                <div className="form-group">
                    <label>Address :</label>
                    <input type="text" placeholder="Enter your address" name='address' value={formData.address} onChange={(e) => { handelInput(e) }} />
                </div>

                <div className="form-group">
                    <label>City :</label>
                    <input type="text" placeholder="Enter your city" name='city' value={formData.city} onChange={(e) => { handelInput(e) }} />
                </div>

                <div className="form-group">
                    <label>Phone Number :</label>
                    <input type="tel" placeholder="Enter phone number" name='phone' value={formData.phone} onChange={(e) => { handelInput(e) }} />
                </div>

                <div className="form-group">
                    <label>Nationality : </label>
                    <select name='nationality' required value={formData.nationality}
                        onChange={(e) => { handelInput(e) }}>
                        <option value="">Select nationality</option>
                        <option value='Indian'>Indian</option>
                        <option value='American'>American</option>
                        <option value='Canadian'>Canadian</option>
                        <option value='British'>British</option>
                        <option value='Australian'>Australian</option>
                    </select>
                </div>
                <div className='form-group'>
                      <button type="submit">Submit</button>
                </div>
              
            </form >

        </div >
    )
}

export default Register;