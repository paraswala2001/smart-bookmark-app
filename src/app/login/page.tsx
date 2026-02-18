"use client";

import { supabase } from "../lib/supabaseClient";

export default function LoginPage() {
  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
        options: {
       redirectTo: "http://localhost:3000/dashboard",
  },
    });

    if (error) {
      console.error("Google sign-in error:", error.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <button
        onClick={signInWithGoogle}
        className="px-4 py-2 border rounded"
      >
        Sign in with Google
      </button>
    </div>
  );
}
