import React from 'react';
import './App.css';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from './Components/Shared/Layout';
import Login from './Components/User/Login';
import Register from './Components/User/Register';
import Home from './Components/Home';
import Products from './Components/Products/Products';
import SingleProduct from './Components/Products/SingleProduct';
import AdminCurd from './Components/Products/AdminCrud';
import Search from './Components/Products/Search';


function App() {


  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<Home />}></Route>
            <Route path='/products' element={<Products />}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/register' element={<Register />}></Route>
            <Route path='/product/:_id' element={<SingleProduct />}></Route>
            <Route path='/admin' element={<AdminCurd />}></Route>
            <Route path='/products/:type' element={<Search />}></Route>
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
