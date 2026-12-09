import {useState} from "react";

import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Handel loading and error
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handelLogin =async (e)=>{
    e.preventDefault();

    setError("");
    setLoading(true);

    try{
      const response = await fetch("http://localhost:3000/login", {
        method : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if(!response.ok){
        throw new Error(data.error || "Login failed");
      }

      // store JWT token 
      localStorage.setItem("token", data.token);
      alert("Login successful!");
      navigate("/")

    }catch(err){
      console.log(err);
      setError(err.message);
    }
    finally{
      setLoading(false);
    }

  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center items-center bg-blue-700 text-white p-12">
          <h1 className="text-3xl font-bold mb-4">Campus Lost & Found</h1>

          <p className="text-blue-100 text-center leading-relaxed">
            Helping students reconnect with their lost belongings. A safer and
            smarter campus community.
          </p>

          <div className="mt-10 text-7xl">🔍</div>

          <p className="mt-8 text-sm text-blue-200">
            Find it. Claim it. Recover it.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-8 sm:p-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Welcome Back!</h2>

            <p className="text-gray-500 mt-2">Login to your account</p>
          </div>

          <form onSubmit={handelLogin}  className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md"
            >
               {loading ? "Logging in..." : "Login"}
            </button>

            <span onClick={()=>{navigate("/Signup")}}
            className=" flex justify-center cursor-pointer hover:text-blue-800 text-blue-500 font-semibold py-3 rounded-lg  duration-300 ">I have not an account</span>

          

          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
