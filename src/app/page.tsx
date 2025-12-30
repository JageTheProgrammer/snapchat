import Image from "next/image";
import React from "react";
import '@/app/globals.css';

export default function Home() {
  return (
    <section className="animate-[gradientMove_10s_ease_infinite] bg-[length:400%_400%] bg-gradient-to-r from-[#fffc00] via-white to-[#fffc00]">
      <div className="hero-container">
        <h1>Welcome to Snapchat Clone</h1>
        <Image
          src="/snapchat-logo.png"
          alt="Snapchat Logo"
          width={80}
          height={80}
        />
      </div>
    </section>
  );
}
