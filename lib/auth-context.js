// // "use client";

// // import { createContext, useContext, useState, useEffect } from 'react';
// // import { useRouter } from 'next/navigation';

// // const AuthContext = createContext(undefined);

// // export const useAuth = () => {
// //   const context = useContext(AuthContext);
// //   if (context === undefined) {
// //     throw new Error('useAuth must be used within an AuthProvider');
// //   }
// //   return context;
// // };

// // export const AuthProvider = ({ children }) => {
// //   const [user, setUser] = useState(null);
// //   const [token, setToken] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const router = useRouter();

// //   useEffect(() => {
// //     console.log('AuthProvider mounted, checking auth status...');
// //     checkAuthStatus();
// //   }, []);

// //   // Debug log whenever user/token changes
// //   useEffect(() => {
// //     console.log('Auth state changed:', { user, token, loading });
// //   }, [user, token, loading]);

// //   const checkAuthStatus = async () => {
// //     console.log('Checking auth status...');
// //     try {
// //       const response = await fetch('/api/auth/me', {
// //         credentials: 'include'
// //       });
      
// //       console.log('Auth check response:', response.status);
      
// //       if (response.ok) {
// //         const userData = await response.json();
// //         console.log('Auth check success:', userData);
// //         setUser(userData.user);
// //         setToken(userData.token);
// //       } else {
// //         const errorData = await response.text();
// //         console.log('Auth check failed:', response.status, errorData);
// //         setUser(null);
// //         setToken(null);
// //       }
// //     } catch (error) {
// //       console.error('Auth check error:', error);
// //       setUser(null);
// //       setToken(null);
// //     } finally {
// //       setLoading(false);
// //       console.log('Auth check completed');
// //     }
// //   };

// //   const login = async (email, password, redirectPath = '/appp/dashboard') => {
// //     console.log('Login attempt for:', email);
// //     try {
// //       const response = await fetch('/api/auth/login', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({ email, password }),
// //         credentials: 'include'
// //       });

// //       const data = await response.json();
// //       console.log('Login response:', { status: response.status, data });

// //       if (response.ok) {
// //         console.log('Login successful, setting user:', data.user);
// //         setUser(data.user);
// //         setToken(data.token);
        
// //         // Add a small delay to ensure state is updated before redirect
// //         setTimeout(() => {
// //           console.log('Redirecting to:', redirectPath);
// //           router.push(redirectPath);
// //         }, 100);
        
// //         return { success: true, user: data.user };
// //       } else {
// //         console.log('Login failed:', data.error);
// //         return { success: false, error: data.error || 'Login failed' };
// //       }
// //     } catch (error) {
// //       console.error('Login network error:', error);
// //       return { success: false, error: 'Network error' };
// //     }
// //   };

// //   const logout = async () => {
// //     console.log('Logout initiated');
// //     try {
// //       await fetch('/api/auth/logout', {
// //         method: 'POST',
// //         credentials: 'include'
// //       });
// //       console.log('Logout API call completed');
// //     } catch (error) {
// //       console.error('Logout error:', error);
// //     } finally {
// //       setUser(null);
// //       setToken(null);
// //       console.log('User state cleared, redirecting to login');
// //       router.push('/auth/login');
// //     }
// //   };

// //   const value = {
// //     user,
// //     token,
// //     loading,
// //     login,
// //     logout,
// //     checkAuthStatus
// //   };

// //   return (
// //     <AuthContext.Provider value={value}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };\











// 'use client';

// import { createContext, useContext, useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation';

// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const router = useRouter();

//   // Check auth on mount
//   useEffect(() => {
//     checkAuth();
//   }, []);

//   const checkAuth = async () => {
//     try {
//       const res = await fetch('/api/auth/me', {
//         credentials: 'include',
//         cache: 'no-store'
//       });
      
//       if (res.ok) {
//         const data = await res.json();
//         setUser(data.user);
//         setToken(data.token);
//         console.log('Auth check successful:', data.user);
//       } else {
//         setUser(null);
//         setToken(null);
//       }
//     } catch (error) {
//       console.error('Auth check failed:', error);
//       setUser(null);
//       setToken(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = async () => {
//     try {
//       await fetch('/api/auth/logout', { 
//         method: 'POST',
//         credentials: 'include'
//       });
//     } catch (error) {
//       console.error('Logout error:', error);
//     }
//     setUser(null);
//     setToken(null);
//     router.push('/signup');
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, loading, logout, checkAuth }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within AuthProvider');
//   }
//   return context;
// }




















'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Check auth on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me', {
        credentials: 'include',
        cache: 'no-store'
      });
      
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setToken(data.token);
        console.log('Auth check successful:', data.user);
      } else {
        setUser(null);
        setToken(null);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      setUser(null);
      setToken(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        setToken(data.token);
        router.push('/dashboard');
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Server error' };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { 
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
    setUser(null);
    setToken(null);
    router.push('/signup');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}