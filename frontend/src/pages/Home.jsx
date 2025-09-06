import React from "react";

export default function Home() {
  return (
    <section className="text-center mt-16">
      <h1 className="text-4xl font-bold mb-4">
        Secure, Transparent & Easy Digital Voting
      </h1>
      <p className="mb-6 text-gray-700">
        Cast your vote online with complete privacy. Fast, secure, and reliable.
      </p>
      <button
        onClick={() => (window.location = "/login")}
        className="px-8 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Get Started
      </button>
    </section>
  );
}
