
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { useRegisterMutation } from "../../redux/api/users";
import { toast } from "react-toastify";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [location, setLocation] = useState("");
  const [userType, setUserType] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [register] = useRegisterMutation();
  const { userInfo } = useSelector((state) => state.auth);

  // useEffect(() => {
  //   if (userInfo?.userType) {
  //     console.log("Redirecting user:", userInfo.userType);
  //     navigate(userInfo.userType === "buyer" ? "/seller" : "/farmerhome", { replace: true });
  //   }
  // }, [userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
    } else {
      try {
        const res = await register({ username, email, password, location, userType }).unwrap();
        dispatch(setCredentials({ ...res }));
        navigate(res.userType === "buyer" ? "/seller" : "/farmerhome", { replace: true });
        toast.success("User successfully registered.");
      } catch (err) {
        console.log(err);
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  return (
    <div className="lr-body">
      
      <div className="container">
        <div className="login-box">
          <h2>Register</h2>
          <form onSubmit={submitHandler}>
            <div className="input-box">
              <input type="text" name="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
              <label>Username</label>
            </div>
            <div className="input-box">
              <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <label>Email</label>
            </div>
            <div className="input-box">
              <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <label>Password</label>
            </div>
            <div className="input-box">
              <input type="password" name="confirm_password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
              <label>Confirm Password</label>
            </div>
            <div className="input-box">
              <input type="text" name="location" value={location} onChange={(e) => setLocation(e.target.value)} required />
              <label>Location</label>
            </div>
            <div className="input-box">
              <input type="text" name="user_type" value={userType} onChange={(e) => setUserType(e.target.value)} required />
              <label>user type</label>
            </div>
            <button className="btnn" type="submit">Register</button>
            <p className="register">
              Already have an account? <Link to="/">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;


