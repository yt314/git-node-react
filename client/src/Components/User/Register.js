import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useRegisterUserMutation } from '../../features/user/userApiSlice';

import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';
import { FloatLabel } from "primereact/floatlabel";
import { Password } from "primereact/password";


const Register = () => {
    const [registerFunc, { isSuccess }] = useRegisterUserMutation();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        userName: '',
        userCode: '',
        password: '',
        phone: '',
        email: ''
    });

    useEffect(() => {
        if (isSuccess) {
            navigate("/login");
        }
    }, [isSuccess, navigate]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        registerFunc(formData);
    };         

    return (
        <div className="min-h-screen flex justify-content-center align-items-start pt-8 pb-5 px-5 surface-50">

            <div className="w-full md:w-30rem p-5 surface-card border-round-xl">
                <div className="text-center text-4xl font-bold p-5 mb-4 text-900 surface-100 border-round-xl">יצירת משתמש</div>
                <form onSubmit={handleSubmit} className="flex flex-column gap-5">

                    <div className="p-field p-fluid">
                        <FloatLabel>
                            <InputText id="userName" className="w-full surface-100" onChange={handleChange} name="userName" type="text" required />
                            <label htmlFor="userName" className="text-color-secondary font-semibold">userName</label>
                        </FloatLabel>
                    </div>

                    <div className="p-field p-fluid">
                        <FloatLabel>
                            <InputText id="userCode" className="w-full surface-100" onChange={handleChange} name="userCode" type="text"required />
                            <label htmlFor="userCode" className="text-color-secondary font-semibold">userCode</label>
                        </FloatLabel>
                    </div>

                    <div className="p-field p-fluid">
                        <FloatLabel>
                            <Password inputStyle={{backgroundColor: '#f9fafb'}} id="password" className="w-full surface-100" onChange={handleChange} name="password"type="password" required toggleMask feedback={false}/>
                            <label htmlFor="password" className="text-color-secondary font-semibold">password</label>
                        </FloatLabel>
                    </div>

                    <div className="p-field p-fluid">
                        <FloatLabel>
                            <InputText  id="phone" className="w-full surface-100" onChange={handleChange} name="phone" type="phone" required />
                            <label htmlFor="phone" className="text-color-secondary font-semibold">phone</label>
                        </FloatLabel>
                    </div>

                    <div className="p-field p-fluid">
                        <FloatLabel>
                            <InputText id="email" className="w-full surface-100" onChange={handleChange} name="email" type="email" required />
                            <label htmlFor="email" className="text-color-secondary font-semibold">email</label>
                        </FloatLabel>
                    </div>

                    <div className="flex justify-content-center mt-4">
                        <Button style={{backgroundColor: '#ead0ca'}} type="submit" label="הירשם" icon="pi pi-user-plus" iconPos="right" className="p-button-lg w-full p-button-raised p-button-primary font-bold text-xl hover:shadow-6 transition-all transition-duration-300"
                        />
                    </div>

                    <Divider align="center" className="my-5">
                        <span className="text-color-secondary text-lg font-medium">או</span>
                    </Divider>

                    <NavLink to='/login'
                        className="text-center font-bold text-blue-500 hover:text-blue-700 text-lg no-underline transition-all transition-duration-300">
                        כבר יש לך חשבון? <span className="underline">התחבר עכשיו</span>
                    </NavLink>
                </form>
            </div>
        </div>
    );
};
export default Register;