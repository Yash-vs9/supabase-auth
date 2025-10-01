'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { Session } from '@supabase/supabase-js';
import { Loader2 } from "lucide-react"; // optional loading icon

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const getSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) console.error(error);
      setSession(data.session);
      setLoading(false);
    };

    getSession();
    console.log(session)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, newSession) => setSession(newSession)
    );

    return () => subscription.unsubscribe();
  }, []);
  useEffect(() => {
    console.log("Session changed:", session);
  }, [session]);

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    //   options: { redirectTo: "http://localhost:3000/auth" },
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-950 text-white">
        <Loader2 className="animate-spin w-8 h-8 text-cyan-400" />
      </div>
    );
  }
  
  if (!session) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-950">
        <div className="bg-gray-900 rounded-2xl shadow-xl p-8 w-[350px] text-center">
          <h1 className="text-2xl font-semibold text-white mb-4">
            {session}
            Welcome Back
          </h1>
          <p className="text-gray-400 text-sm mb-6">
            Sign in to continue with your account
          </p>

          <button
            onClick={handleGoogleLogin}
            className="flex items-center justify-center w-full py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-medium rounded-xl shadow-md transition"
          >
            <svg
              className="w-5 h-5 mr-2"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
            >
              <path
                fill="#FFC107"
                d="M43.6 20.5H42V20H24v8h11.3C33.7 32.3 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 
                12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.5 29.6 4 24 4 12.9 
                4 4 12.9 4 24s8.9 20 20 20c11.6 0 19.7-8.1 
                19.7-19.5 0-1.3-.1-2.3-.3-3.3z"
              />
              <path
                fill="#FF3D00"
                d="M6.3 14.7l6.6 4.8C14.4 16.1 18.9 
                14 24 14c3.1 0 5.9 1.2 
                8 3.1l5.7-5.7C34.5 6.5 
                29.6 4 24 4c-7.9 0-14.7 
                4.6-17.7 11.3z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.3 0 10.2-1.8 
                14-5l-6.4-5.2C29.4 36 
                27 37 24 37c-5.3 0-9.7-3.6-11.3-8.5l-6.6 
                5.1C9.3 39.4 16 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.6 20.5H42V20H24v8h11.3c-1.3 
                3.9-5.2 7-9.3 7-2.9 0-5.5-1.1-7.4-2.9l-6.6 
                5.1C14.3 39.4 19.7 44 24 44c11.6 
                0 19.7-8.1 19.7-19.5 0-1.3-.1-2.3-.3-3.3z"
              />
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-950 text-white">
      <div className="bg-gray-900 rounded-2xl p-8 w-[350px] text-center shadow-xl">
        <h1 className="text-2xl font-semibold mb-4">🎉 Logged In</h1>
        <p className="text-gray-400">Welcome, you are authenticated!</p>
      </div>
    </div>
  );
}