// import React from "react";
// import "../../styles.css";
// import { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// // import Loader from "../../components/Loader";
// import { setCredentials } from "../../redux/features/auth/authSlice";
// import { useLoginMutation } from "../../redux/api/users";
// import { toast } from "react-toastify";

// const Login = () => {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   console.log(email)
//   console.log(password)

//   const dispatch = useDispatch();
//   const navigate = useNavigate();
  
//   const [login, { isLoading }] = useLoginMutation();

//   const { userInfo } = useSelector((state) => state.auth);

//   const { search } = useLocation();
//   const sp = new URLSearchParams(search);
//   // const redirect = sp.get("redirect") || "/farmerhome";

//   const redirect = "/farmerhome";
//   const Bredirect = "/seller";

//   // useEffect(() => {
//   //     if (userInfo?.userType) {
//   //       console.log("Redirecting user:", userInfo.userType);
        
//   //       if (userInfo.userType === "buyer" && location.pathname !== "/seller") {
//   //         navigate("/seller", { replace: true });  
//   //       } else if (userInfo.userType === "farmer" && location.pathname !== "/farmerhome") {
//   //         navigate("/farmerhome", { replace: true });
//   //       }
//   //     }
//   //   }, [userInfo]);

//   useEffect(() => {
//     if (userInfo?.userType) {
//       console.log("Redirecting user:", userInfo.userType);
      
//       if (userInfo.userType === "buyer" && location.pathname !== "/seller") {
//         navigate("/seller", { replace: true });  
//       } else if (userInfo.userType === "farmer" && location.pathname !== "/farmerhome") {
//         navigate("/farmerhome", { replace: true });
//       }
//     }
//   }, [userInfo]);

//   // useEffect(() => {
//   //   if (userInfo) {
//   //     navigate(redirect);
//   //   }
//   // }, [navigate, redirect, userInfo]);


//   const submitHandler = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await login({ email, password, }).unwrap();
//       dispatch(setCredentials({ ...res }));
//       if (res.userType === "buyer") {
//         navigate("/seller", { replace: true });
//       } else if (res.userType === "farmer") {
//         navigate("/farmerhome", { replace: true });
//       }
//       setEmail("");
//       setPassword("");
//     } catch (err) {
//       toast.error(err?.data?.message || err.error);
//     }
//   };


//   return (
//     <div className="lr-body">
//     <div className="container">
//       <div className="login-box">
//         <h2>Login</h2>
//         <form onSubmit={submitHandler}>
//           <div className="input-box">
//             <input type="email" value={email}
//                 onChange={(e) => setEmail(e.target.value)} required />
//             <label>Email</label>
//           </div>
//           <div className="input-box">
//             <input type="password" value={password}
//                 onChange={(e) => setPassword(e.target.value)} required />
//             <label>Password</label>
//           </div>
//           <button className="btnn" type="submit">Login</button>
//           <p className="register">
//             Don't have an account? <Link to="/signup">Register</Link>
//           </p>
//         </form>
//       </div>
//     </div>
//     </div>
//   );
// };

// export default Login;



import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { useLoginMutation } from "../../redux/api/users";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [login] = useLoginMutation();
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo?.userType) {
      console.log("Redirecting user:", userInfo.userType);
      if (userInfo.userType === "buyer") {
        navigate("/seller", { replace: true });  
      } else if (userInfo.userType === "farmer") {
        navigate("/farmerhome", { replace: true });
      }
    }
  }, [userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setCredentials({ ...res }));
      navigate(res.userType === "buyer" ? "/seller" : "/farmerhome", { replace: true });
      setEmail("");
      setPassword("");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="lr-body">
      <div className="container">
        <div className="login-box">
          <h2>Login</h2>
          <form onSubmit={submitHandler}>
            <div className="input-box">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <label>Email</label>
            </div>
            <div className="input-box">
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <label>Password</label>
            </div>
            <button className="btnn" type="submit">Login</button>
            <p className="register">
              Don't have an account? <Link to="/signup">Register</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
