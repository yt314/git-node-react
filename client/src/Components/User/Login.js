import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useLoginUserMutation } from '../../features/user/userApiSlice';
import { setToken } from '../../features/user/userSlice';
import { useDispatch } from 'react-redux';
import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { FloatLabel } from 'primereact/floatlabel';
import { Toast } from 'primereact/toast';


const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const toast = useRef(null);

    const [loginFunc, { isError, error, isSuccess, data }] = useLoginUserMutation();

    const [formData, setFormData] = useState({
        userName: '',
        userCode: '',
        password: ''
    });

    useEffect(() => {
        if (isSuccess) {
            dispatch(setToken(data));
            toast.current.show({
                severity: 'success',
                summary: 'התחברת בהצלחה!',
                detail: 'ברוך הבא!',
                life: 2000
            });
            setTimeout(() => {
                navigate("/");
            }, 1000);
        }
    
        if (isError) {
            toast.current.show({
                severity: 'error',
                summary: 'שגיאה בהתחברות',
                detail: `שגיאה: ${error?.data?.message || error?.error || 'שגיאה לא ידועה'}. אנא נסה שוב.`,
                life: 5000
            });
        }
    }, [isSuccess, isError, error, dispatch, navigate, data]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        loginFunc(formData);
    };

    return (<>
            <Toast ref={toast} />
        <div className="min-h-screen flex justify-content-center align-items-start pt-8 pb-5 px-5 surface-50">
            
            <div className="w-full md:w-30rem p-5 surface-card border-round-xl"> 
                <div className="text-center text-4xl font-bold p-5 mb-4 text-900 surface-100 border-round-xl"> 
                    התחברות
                </div>
                <form onSubmit={handleSubmit} className="flex flex-column gap-5">
                    
                    <div className="p-field p-fluid">
                        <FloatLabel>
                            <InputText id="username" className="w-full surface-100" onChange={handleChange} name="userName" type="text" required />
                            <label htmlFor="username" className="text-color-secondary font-semibold">user name</label>
                        </FloatLabel>
                    </div>

                    <div className="p-field p-fluid">
                        <FloatLabel>
                            <InputText id="usercode" className="w-full surface-100" onChange={handleChange} name="userCode" type="text" required />
                            <label htmlFor="usercode" className="text-color-secondary font-semibold">user code</label>
                        </FloatLabel>
                    </div>

                    <div className="p-field p-fluid">
                        <FloatLabel>
                            <Password inputStyle={{backgroundColor: '#f9fafb'}} id="password" className="w-full surface-100" onChange={handleChange} name="password" type="password" required toggleMask feedback={false}/>
                            <label htmlFor="password" className="text-color-secondary font-semibold">password</label>
                        </FloatLabel>
                    </div>

                    <div className="flex justify-content-center mt-4">
                        <Button style={{backgroundColor: '#ead0ca'}} type="submit" label="התחברות" icon="pi pi-sign-in" iconPos="right" className="p-button-lg w-full p-button-raised p-button-primary font-bold text-xl hover:shadow-6 transition-all transition-duration-300" />
                    </div>
                    
                    <Divider align="center" className="my-5">
                        <span className="text-color-secondary text-lg font-medium">או</span>
                    </Divider>
                    
                    <NavLink to='/register' 
                        className="text-center font-bold text-blue-500 hover:text-blue-700 text-lg no-underline transition-all transition-duration-300"> 
                        עדיין אין לך חשבון? <span className="underline">הירשם עכשיו</span>
                    </NavLink>
                </form>
            </div>
        </div>
    </>);
};

export default Login;
