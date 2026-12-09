import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name :"",
    email : "",
    password :"",
    confirmPassword :""
  });

  const [error, setError] = useState(""); 
  const [loading, setLoading] = useState(false);
  
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center items-center bg-blue-700 text-white p-12">

          <h1 className="text-3xl font-bold mb-4">
            Campus Lost & Found
          </h1>

          <p className="text-blue-100 text-center leading-relaxed">
            Join our campus community and help others
            reconnect with their lost belongings.
          </p>

          <div className="mt-10 text-7xl">
            🔍
          </div>

          <p className="mt-8 text-sm text-blue-200">
            Find it. Claim it. Recover it.
          </p>

        </div>

        {/* Right Section */}
        <div className="p-8 sm:p-12">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              Create Account
            </h2>

            <p className="text-gray-500 mt-2">
              Register to get started
            </p>
          </div>

          <form className="space-y-5">

            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Username
              </label>

              <input
                type="text"
                placeholder="Enter your username"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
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
                placeholder="Create a password"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm your password"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md"
            >
              Create Account
            </button>

          <span onClick={()=>{navigate("/Login")}}
            className=" flex justify-center cursor-pointer hover:text-blue-800 text-blue-500 font-semibold py-3 rounded-lg  duration-300 ">Already have an account</span>

          </form>

         
        </div>
      </div>
    </div>
  );
}

export default Signup;
