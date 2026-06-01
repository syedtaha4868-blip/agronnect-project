// import { useState, useContext, useEffect } from "react";
// import { ShopContext } from "../context/ShopContext";
// import axios from 'axios';
// import { toast } from 'react-toastify';
// const Login = () => {

//   const [currentState,setCurrentState] = useState('Login');
//   const { token, setToken, navigate, backendUrl } = useContext(ShopContext);
//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");
//   const [email, setEmail] = useState("");

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();
//     try {
//       if (currentState === 'Sign Up') {
//         const response = await axios.post(backendUrl + '/api/user/register', {name,email,password})
//         if(response.data.success){
//           setToken(response.data.token);
//           localStorage.setItem('token',response.data.token);
//         }else{
//           toast.error(response.data.message);
//         }
        
//       } else {
//         const response = await axios.post(backendUrl + '/api/user/login', {email,password})
//         if(response.data.success){
//           setToken(response.data.token);
//           localStorage.setItem('token',response.data.token);
//         }else{
//           toast.error(response.data.message);
//         }
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   }

//   useEffect(()=>{
//     if (token) {
//       navigate('/');
//     }
//   },[token])

//   return (
//     <form onSubmit={onSubmitHandler} className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-[#FAFAFA]">
//       <div className="inline-flex items-center gap-2 mb-2 mt-10">
//         <p className="prata-regular text-3xl">{currentState}</p>
//         <hr className="border-none h-[1.5px] w-8 bg-[#1D4ED8]" />
//       </div>
//       {currentState === 'Login' ? '' :<input onChange={(e)=>setName(e.target.value)} value={name} className="w-full px-3 py-2 border border-gray-800 text-[#000000]" type="text" placeholder="Name" required/>}
//       <input onChange={(e)=>setEmail(e.target.value)} value={email} className="w-full px-3 py-2 border border-gray-800 text-[#000000]" type="email" placeholder="Email" required/>
//       <input onChange={(e)=>setPassword(e.target.value)} value={password} className="w-full px-3 py-2 border border-gray-800 text-[#000000]" type="password" placeholder="Password" required/>
//       <div className="w-full flex justify-between text-sm mt-[-8px]">
//         <p className="cursor-pointer">Forgot yout password?</p>
//         {
//           currentState === 'Login'
//           ? <p onClick={() =>setCurrentState('Sign Up')} className="cursor-pointer">Create Account</p>
//           : <p onClick={() =>setCurrentState('Login')} className="cursor-pointer">Login Here</p>
//         }
//       </div>
//       <button className="bg-[#1D4ED8] text-white font-light px-8 py-2 mt-4 hover:bg-[#3b82f6]">{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
//     </form>
//   )
// }

// export default Login
















import { useState, useContext, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  const [currentState, setCurrentState] = useState('Login');
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  // ── Inline error states ──────────────────────────────────────────────────
  const [nameError, setNameError]       = useState("");
  const [emailError, setEmailError]     = useState("");
  const [passwordError, setPasswordError] = useState("");

  // ── TC1.2 iv) Name: alphabetic only (letters + spaces) ──────────────────
  const handleNameChange = (e) => {
    const val = e.target.value;
    // Allow letters and spaces only — reject digits and special chars
    if (/[^a-zA-Z\s]/.test(val)) {
      setNameError("Name must contain alphabetic characters only.");
    } else {
      setNameError("");
    }
    // Still update state so user sees what they typed
    setName(val);
  };

  // ── TC1.2 i-iii) Email: alphanumeric local part + @ + gmail.com ─────────
  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);

    if (val === "") {
      setEmailError("");
      return;
    }

    // Must contain exactly one @
    if (!val.includes("@")) {
      setEmailError('Email must contain "@".');
      return;
    }

    const [localPart, domain] = val.split("@");

    // Local part: alphanumeric only
    if (!/^[a-zA-Z0-9]+$/.test(localPart)) {
      setEmailError("Email prefix must contain only alphanumeric characters (a–z, A–Z, 0–9).");
      return;
    }

    // Domain must be gmail.com
    if (domain !== undefined && domain !== "" && domain !== "gmail.com") {
      setEmailError('Domain must be "@gmail.com".');
      return;
    }

    setEmailError("");
  };

  // ── TC1.3 Password: min 6, max 10 characters ─────────────────────────────
  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);

    if (val.length === 0) {
      setPasswordError("");
    } else if (val.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
    } else if (val.length > 10) {
      setPasswordError("Password must not exceed 10 characters.");
    } else {
      setPasswordError("");
    }
  };

  // ── Final validation before submit ───────────────────────────────────────
  const validate = () => {
    let valid = true;

    if (currentState === 'Sign Up') {
      if (!name.trim()) {
        setNameError("Name is required.");
        valid = false;
      } else if (/[^a-zA-Z\s]/.test(name)) {
        setNameError("Name must contain alphabetic characters only.");
        valid = false;
      }
    }

    // Full email format check on submit
    const emailRegex = /^[a-zA-Z0-9]+@gmail\.com$/;
    if (!emailRegex.test(email)) {
      setEmailError('Enter a valid email in the format: example@gmail.com');
      valid = false;
    }

    if (password.length < 6 || password.length > 10) {
      setPasswordError("Password must be between 6 and 10 characters.");
      valid = false;
    }

    return valid;
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (currentState === 'Sign Up') {
        const response = await axios.post(backendUrl + '/api/user/register', { name, email, password });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(backendUrl + '/api/user/login', { email, password });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (token) navigate('/');
  }, [token]);

  // ── Helper: error message display ────────────────────────────────────────
  const ErrorMsg = ({ msg }) =>
    msg ? <p className="text-red-500 text-xs mt-[-10px] self-start">{msg}</p> : null;

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-[#FAFAFA]">

      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-[#1D4ED8]" />
      </div>

      {/* ── Name field (Sign Up only) ── */}
      {currentState === 'Sign Up' && (
        <>
          <input
            onChange={handleNameChange}
            value={name}
            className="w-full px-3 py-2 border border-gray-800 text-[#000000]"
            type="text"
            placeholder="Name"
            required
          />
          <ErrorMsg msg={nameError} />
        </>
      )}

      {/* ── Email field ── */}
      <input
        onChange={handleEmailChange}
        value={email}
        className="w-full px-3 py-2 border border-gray-800 text-[#000000]"
        type="text"
        placeholder="Email"
        required
      />
      <ErrorMsg msg={emailError} />

      {/* ── Password field ── */}
      <input
        onChange={handlePasswordChange}
        value={password}
        className="w-full px-3 py-2 border border-gray-800 text-[#000000]"
        type="password"
        placeholder="Password"
        required
      />
      <ErrorMsg msg={passwordError} />

      <div className="w-full flex justify-between text-sm mt-[-8px]">
        <p className="cursor-pointer">Forgot your password?</p>
        {currentState === 'Login'
          ? <p onClick={() => setCurrentState('Sign Up')} className="cursor-pointer">Create Account</p>
          : <p onClick={() => setCurrentState('Login')} className="cursor-pointer">Login Here</p>
        }
      </div>

      <button className="bg-[#1D4ED8] text-white font-light px-8 py-2 mt-4 hover:bg-[#3b82f6]">
        {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
      </button>

    </form>
  );
};

export default Login;