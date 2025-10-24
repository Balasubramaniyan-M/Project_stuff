// app/components/auth/GoogleLoginButton.tsx

"use client";

import { auth, provider } from "@/app/firebase"; // Make sure path to firebase.ts is correct
import { signInWithPopup } from "firebase/auth";
import { useRouter } from 'next/navigation'; // Import useRouter

export default function GoogleLoginButton() {
  const router = useRouter(); // Initialize the router

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("Logged in user:", user);

      // Redirect to the dashboard after successful login
      router.push('/dashboard'); 

    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  // V-- THIS IS THE MISSING PART --V
  return (
    <button 
      onClick={handleLogin}
      // You can add styling here with className
      className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
    >
      Sign in with Google
    </button>
  );
  // ^-- END OF MISSING PART --^
}