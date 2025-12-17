import { CircularProgress } from "@mui/material";
import { Button, Stack, TextField } from "@mui/material";
import { Box } from "@mui/system";
import axios from "axios";
import { useSnackbar } from "notistack";
import React, { useState } from "react";
import { useHistory, Link } from "react-router-dom";
import { config } from "../App";
import Footer from "./Footer";
import Header from "./Header";
import "./Login.css";

const Login = ({setIsLoggedIn}) => {

  const history = useHistory();

  const handleLoginSuccess = (token, username, balance) => {
    persistLogin(token, username, balance);
    
    if (setIsLoggedIn) {
      setIsLoggedIn(true);
    }
  
    // Ensure localStorage is updated before redirecting
    setTimeout(() => {
      if (history) {
        history.push("/");
      }
    }, 100); 
  };
  

  const { enqueueSnackbar } = useSnackbar();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);




  const handleInputChange = (event) => {
    setFormData({...formData, [event.target.name]: event.target.value});
  }

  // TODO: CRIO_TASK_MODULE_LOGIN - Fetch the API response
  /**
   * Perform the Login API call
   * @param {{ username: string, password: string }} formData
   *  Object with values of username, password and confirm password user entered to register
   *
   * API endpoint - "POST /auth/login"
   *
   * Example for successful response from backend:
   * HTTP 201
   * {
   *      "success": true,
   *      "token": "testtoken",
   *      "username": "criodo",
   *      "balance": 5000
   * }
   *
   * Example for failed response from backend:
   * HTTP 400
   * {
   *      "success": false,
   *      "message": "Password is incorrect"
   * }
   *
   */
   const login = async (formData) => {
    if(!validateInput(formData)) return;

    setLoading(true);

    try{
      const response = await axios.post(`${config.endpoint}/auth/login`, formData,  {
        headers: { "Content-Type": "application/json" },
      });


      if(response.status === 201){
        enqueueSnackbar("Logged in successfully", {variant: "success"});
        handleLoginSuccess(response.data.token, response.data.username, response.data.balance);
        history.push("/");

      }
    }catch(error){
      if(error.response && error.response.status === 400){
        enqueueSnackbar(error.response.data.message, {variant: "error"});
      }else{
        enqueueSnackbar("Something went wrong. Try again later.", {variant: "error"});
      }
    } finally{
      setLoading(false);
    }
  };

  // TODO: CRIO_TASK_MODULE_LOGIN - Validate the input
  /**
   * Validate the input values so that any bad or illegal values are not passed to the backend.
   *
   * @param {{ username: string, password: string }} data
   *  Object with values of username, password and confirm password user entered to register
   *
   * @returns {boolean}
   *    Whether validation has passed or not
   *
   * Return false and show warning message if any validation condition fails, otherwise return true.
   * (NOTE: The error messages to be shown for each of these cases, are given with them)
   * -    Check that username field is not an empty value - "Username is a required field"
   * -    Check that password field is not an empty value - "Password is a required field"
   */
  const validateInput = (data) => {
    if(!data.username){
      enqueueSnackbar("Username is a required field", { variant: "warning" });
      return false;
    }
    if(data.password.length < 6){
      enqueueSnackbar("Password is a required field", { variant: "warning" });
      return false;
    }
    return true;
  };

  // TODO: CRIO_TASK_MODULE_LOGIN - Persist user's login information
  /**
   * Store the login information so that it can be used to identify the user in subsequent API calls
   *
   * @param {string} token
   *    API token used for authentication of requests after logging in
   * @param {string} username
   *    Username of the logged in user
   * @param {string} balance
   *    Wallet balance amount of the logged in user
   *
   * Make use of localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
   * -    `token` field in localStorage can be used to store the Oauth token
   * -    `username` field in localStorage can be used to store the username that the user is logged in as
   * -    `balance` field in localStorage can be used to store the balance amount in the user's wallet
   */
  const persistLogin = (token, username, balance) => {
    localStorage.setItem("token", token);
    localStorage.setItem("username", username);
    localStorage.setItem("balance", balance);
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      minHeight="100vh"
    >
      <Header hasHiddenAuthButtons={true} />
      <Box className="content">
        <Stack spacing={2} className="form">
          <h2 className="title">Login</h2>
          <TextField 
          id="username"
          label="username"
          variant="outlined"
          title="Username"
          name="username"
          placeholder="Enter Username"
          fullWidth
          value={formData.username}
          onChange={handleInputChange} 
          />
          <TextField 
          id="password"
          variant="outlined"
          label="Password"
            name="password"
            type="password"
            helperText="Password must be atleast 6 characters length"
            fullWidth
            placeholder="Enter a password"
            value={formData.password}
            onChange={handleInputChange}
          />
          <div>
          <Button
          className="button"
          variant="contained"
          fullWidth
          onClick={() => login(formData)}
          disabled={loading}
          >
           {loading ? <CircularProgress size={24} color="inherit" /> : "LOGIN TO QKART"} 
            
          </Button>
          </div>

          <p className="secondary-action">
            Don't have an account?{" "}
            <Link className="link" to="/register">
              Register now
            </Link>
          </p>
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};

export default Login;
