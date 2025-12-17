import React, { useState } from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import Products from "./components/Products";
import Header from "./components/Header";
import Register from "./components/Register";
import Login from "./components/Login";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Thanks from "./components/Thanks";

import ipConfig from "./ipConfig.json";
import { useLocation } from "react-router-dom/cjs/react-router-dom.min";

export const config = {
  endpoint: `https://takansha898-me-qkart-frontend-v2-3.onrender.com/api/v1`,
};

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  return (

    <div className="App">

    <Switch>
    <Route exact path="/" component={Products} />
        <Route path="/register" component={Register} />
        <Route path="/login" component={Login} />
        <Route path="/cart" component={Cart} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/thanks" component={Thanks} />
    </Switch>
    </div>
 
  );
};

export default App;
