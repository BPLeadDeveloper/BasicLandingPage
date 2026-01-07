'use client';

import { useEffect } from 'react';

export default function Loading() {
  useEffect(() => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      // Add a small delay to ensure smooth transition
      setTimeout(() => {
        loadingScreen.classList.add('hidden');
      }, 1000); // 1 second delay
    }
  }, []);

  return null; // This component doesn't render anything
}