"use client";

import { useState, useEffect } from 'react';

interface User {
  name: string;
  email: string;
  picture: string;
}

export function useUser() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // This effect runs only on the client side
    const userJson = localStorage.getItem('user');
    if (userJson) {
      try {
        setUser(JSON.parse(userJson));
      } catch (e) {
        console.error("Failed to parse user data from localStorage", e);
        localStorage.removeItem('user');
      }
    }
  }, []);

  return { user };
}
