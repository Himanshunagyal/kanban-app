
// // "use client";

// // import { useState } from "react";
// // import { useRouter } from 'next/navigation';

// // export default function SignupPage() {
// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [message, setMessage] = useState("");
// //   const [isLoading, setIsLoading] = useState(false);
// //   const router = useRouter();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setIsLoading(true);

// //     try {
// //       const res = await fetch("/api/auth/signup", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ name, email, password }),
// //       });

// //       const data = await res.json();

// //       if (res.ok) {
// //         setMessage("Signup successful ✅");
// //         router.push('/app/appp/dashboard');
// //       } else {
// //         setMessage(data.error || "Something went wrong ❌");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       setMessage("Server error ❌");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const handleKeyPress = (e) => {
// //     if (e.key === 'Enter') {
// //       handleSubmit(e);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
// //       <div className="w-full max-w-md">
// //         {/* Header */}
// //         <div className="text-center mb-8">
// //           <h1 className="text-3xl font-light text-gray-800 mb-2">Create Account</h1>
// //           <p className="text-gray-600 text-sm">Join us and get started today</p>
// //         </div>

// //         {/* Form Container */}
// //         <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
// //           <div className="space-y-6">
// //             {/* Name Input */}
// //             <div className="relative">
// //               <input
// //                 type="text"
// //                 placeholder="Full Name"
// //                 value={name}
// //                 onChange={(e) => setName(e.target.value)}
// //                 onKeyPress={handleKeyPress}
// //                 required
// //                 className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500"
// //               />
// //             </div>

// //             {/* Email Input */}
// //             <div className="relative">
// //               <input
// //                 type="email"
// //                 placeholder="Email Address"
// //                 value={email}
// //                 onChange={(e) => setEmail(e.target.value)}
// //                 onKeyPress={handleKeyPress}
// //                 required
// //                 className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500"
// //               />
// //             </div>

// //             {/* Password Input */}
// //             <div className="relative">
// //               <input
// //                 type="password"
// //                 placeholder="Password"
// //                 value={password}
// //                 onChange={(e) => setPassword(e.target.value)}
// //                 onKeyPress={handleKeyPress}
// //                 required
// //                 className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500"
// //               />
// //             </div>

// //             {/* Submit Button */}
// //             <button
// //               onClick={handleSubmit}
// //               disabled={isLoading || !name.trim() || !email.trim() || !password.trim()}
// //               className={`w-full py-4 rounded-xl font-medium text-white transition-all duration-300 ${
// //                 isLoading || !name.trim() || !email.trim() || !password.trim()
// //                   ? 'bg-gray-400 cursor-not-allowed'
// //                   : 'bg-gray-800 hover:bg-gray-900 hover:shadow-lg transform hover:-translate-y-0.5'
// //               }`}
// //             >
// //               {isLoading ? (
// //                 <div className="flex items-center justify-center space-x-2">
// //                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
// //                   <span>Creating Account...</span>
// //                 </div>
// //               ) : (
// //                 'Sign Up'
// //               )}
// //             </button>
// //           </div>

// //           {/* Message Display */}
// //           {message && (
// //             <div className={`mt-6 p-4 rounded-xl text-center font-medium ${
// //               message.includes('✅') 
// //                 ? 'bg-green-50 text-green-700 border border-green-200' 
// //                 : 'bg-red-50 text-red-700 border border-red-200'
// //             }`}>
// //               {message}
// //             </div>
// //           )}
// //         </div>

// //         {/* Footer */}
// //         <div className="text-center mt-8">
// //           <p className="text-gray-600 text-sm">
// //             Already have an account? 
// //             <a href="#" className="text-gray-800 hover:text-gray-900 font-medium ml-1 underline underline-offset-2">
// //               Sign in
// //             </a>
// //           </p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }














// "use client";

// import { useState } from "react";
// import { useRouter } from 'next/navigation';

// export default function SignupPage() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const router = useRouter();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       const res = await fetch("/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: 'include',
//         body: JSON.stringify({ name, email, password }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setMessage("Signup successful ✅ Redirecting to dashboard...");
//         // Immediately redirect to dashboard - auth context will pick up the cookie
//         router.push('/dashboard');
//         router.refresh(); // Force refresh to trigger auth check
//       } else {
//         setMessage(data.error || "Something went wrong ❌");
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("Server error ❌");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       handleSubmit(e);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-light text-gray-800 mb-2">Create Account</h1>
//           <p className="text-gray-600 text-sm">Join us and get started today</p>
//         </div>

//         <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 required
//                 className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500"
//               />
//             </div>

//             <div className="relative">
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500"
//               />
//             </div>

//             <div className="relative">
//               <input
//                 type="password"
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500"
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={isLoading || !name.trim() || !email.trim() || !password.trim()}
//               className={`w-full py-4 rounded-xl font-medium text-white transition-all duration-300 ${
//                 isLoading || !name.trim() || !email.trim() || !password.trim()
//                   ? 'bg-gray-400 cursor-not-allowed'
//                   : 'bg-gray-800 hover:bg-gray-900 hover:shadow-lg transform hover:-translate-y-0.5'
//               }`}
//             >
//               {isLoading ? (
//                 <div className="flex items-center justify-center space-x-2">
//                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                   <span>Creating Account...</span>
//                 </div>
//               ) : (
//                 'Sign Up'
//               )}
//             </button>
//           </form>

//           {message && (
//             <div className={`mt-6 p-4 rounded-xl text-center font-medium ${
//               message.includes('✅') 
//                 ? 'bg-green-50 text-green-700 border border-green-200' 
//                 : 'bg-red-50 text-red-700 border border-red-200'
//             }`}>
//               {message}
//             </div>
//           )}
//         </div>

//         <div className="text-center mt-8">
//           <p className="text-gray-600 text-sm">
//             Already have an account? 
//             <a href="/auth/login" className="text-gray-800 hover:text-gray-900 font-medium ml-1 underline underline-offset-2">
//               Sign in
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
















"use client";

import { useState } from "react";
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Signup successful ✅ Redirecting to dashboard...");
        router.push('/dashboard');
        router.refresh();
      } else {
        setMessage(data.error || "Something went wrong ❌");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error ❌");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-800 mb-2">
            Create Account
          </h1>
          <p className="text-gray-600 text-xs sm:text-sm">Join us and get started today</p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* Name Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500"
              />
            </div>

            {/* Email Input */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500"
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
                className="w-full px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-800 placeholder-gray-500"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || !name.trim() || !email.trim() || !password.trim()}
              className={`w-full py-3 sm:py-4 text-sm sm:text-base rounded-xl font-medium text-white transition-all duration-300 ${
                isLoading || !name.trim() || !email.trim() || !password.trim()
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gray-800 hover:bg-gray-900 hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating Account...</span>
                </div>
              ) : (
                'Sign Up'
              )}
            </button>
          </form>

          {/* Message */}
          {message && (
            <div className={`mt-4 sm:mt-6 p-3 sm:p-4 rounded-xl text-center text-sm sm:text-base font-medium ${
              message.includes('✅') 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {message}
            </div>
          )}
        </div>

        {/* Sign In Link */}
        <div className="text-center mt-6 sm:mt-8">
          <p className="text-gray-600 text-xs sm:text-sm">
            Already have an account? 
            <a href="/login" className="text-gray-800 hover:text-gray-900 font-medium ml-1 underline underline-offset-2">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}