"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const useAuth = () => {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true); // prevent flash

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/"); // redirect if no token
    } else {
      setIsChecking(false); // allow page render
    }
  }, [router]);

  return { isChecking };
};

export default useAuth;