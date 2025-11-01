// // app/auth/login/page.jsx

// "use client";

// import { useState } from "react";
// import { useAuth } from "@/lib/auth-context";

// export default function LoginPage() {
//   const { login } = useAuth();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       const result = await login(email, password); // AuthContext now handles redirect
      
//       if (!result.success) {
//         setError(result.error || "Invalid credentials ❌");
//       }
//       // If successful, AuthContext will handle the redirect automatically
//     } catch (err) {
//       console.error("Login error:", err);
//       setError("Server error ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       handleSubmit(e);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
//       <div className="w-full max-w-md">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-light text-gray-800 mb-2">Welcome Back</h1>
//           <p className="text-gray-600 text-sm">Sign in to your account</p>
//         </div>

//         {/* Form Container */}
//         <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Email Input */}
//             <div className="relative">
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 required
//                 disabled={loading}
//                 className={`w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500 ${
//                   loading ? "opacity-70 cursor-not-allowed" : ""
//                 }`}
//               />
//             </div>

//             {/* Password Input */}
//             <div className="relative">
//               <input
//                 type="password"
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 required
//                 disabled={loading}
//                 className={`w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500 ${
//                   loading ? "opacity-70 cursor-not-allowed" : ""
//                 }`}
//               />
//             </div>

//             {/* Forgot Password Link */}
//             <div className="text-right">
//               <a
//                 href="#"
//                 className="text-sm text-gray-600 hover:text-gray-800 underline underline-offset-2"
//               >
//                 Forgot password?
//               </a>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading || !email.trim() || !password.trim()}
//               className={`w-full py-4 rounded-xl font-medium text-white transition-all duration-300 ${
//                 loading || !email.trim() || !password.trim()
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-gray-800 hover:bg-gray-900 hover:shadow-lg transform hover:-translate-y-0.5"
//               }`}
//             >
//               {loading ? (
//                 <div className="flex items-center justify-center space-x-2">
//                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                   <span>Logging in...</span>
//                 </div>
//               ) : (
//                 "Sign In"
//               )}
//             </button>
//           </form>

//           {/* Error Message */}
//           {error && (
//             <div className="mt-6 p-4 rounded-xl text-center font-medium bg-red-50 text-red-700 border border-red-200">
//               {error}
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="text-center mt-8">
//           <p className="text-gray-600 text-sm">
//             Don&apos;t have an account?
//             <a
//               href="#"
//               className="text-gray-800 hover:text-gray-900 font-medium ml-1 underline underline-offset-2"
//             >
//               Sign up
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }



























// app/auth/login/page.jsx

// app/auth/login/page.jsx

"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await login(email, password);
      
      if (!result.success) {
        setError(result.error || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-800 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600 text-xs sm:text-sm">Sign in to your account</p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* Email Input */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className={`w-full px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500 ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                className={`w-full px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500 ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !email.trim() || !password.trim()}
              className={`w-full py-3 sm:py-4 text-sm sm:text-base rounded-xl font-medium text-white transition-all duration-300 ${
                loading || !email.trim() || !password.trim()
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-800 hover:bg-gray-900 hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Logging in...</span>
                </div>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Error Message */}
          {error && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 rounded-xl text-center text-sm sm:text-base font-medium bg-red-50 text-red-700 border border-red-200">
              {error}
            </div>
          )}
        </div>

        {/* Sign Up Link */}
        <div className="text-center mt-6 sm:mt-8">
          <p className="text-gray-600 text-xs sm:text-sm">
            Don't have an account?
            <Link
              href="/auth/signup"
              className="text-gray-800 hover:text-gray-900 font-medium ml-1 underline underline-offset-2"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}