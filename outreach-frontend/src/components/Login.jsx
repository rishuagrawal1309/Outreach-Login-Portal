import React from "react";

export default function Login() {
  return (
    <div
  style={{
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#000000",  // pure black
    padding: "20px",
    animation: "fadeIn 1s ease-in-out",
  }}
>

      {/* Login Card */}
      <div
        style={{
          width: "420px",
          padding: "35px",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.15)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          textAlign: "center",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.4)",
          animation: "slideUp 0.8s ease",
        }}
      >

        {/* Portal Name */}
        <h2
          style={{
            marginBottom: "8px",
            background: "linear-gradient(90deg, #FFE53B, #FF2525)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "800",
            letterSpacing: "1px",
            fontSize: "26px",
          }}
        >
          IIIT Bangalore Outreach Portal
        </h2>

        <p
          style={{
            color: "white",
            opacity: "0.9",
            marginBottom: "25px",
            fontSize: "15px",
          }}
        >
          Sign in securely using your IIITB Google account
        </p>

        {/* Google Login Button */}
        <a href="http://localhost:8080/oauth2/authorization/google">
          <button
            style={{
              padding: "12px 22px",
              background: "linear-gradient(90deg, #4285F4, #34A853, #FBBC05, #EA4335)",
              backgroundSize: "300% 300%",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "17px",
              cursor: "pointer",
              fontWeight: "bold",
              width: "100%",
              boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
              transition: "0.4s",
              animation: "gradientFlow 4s ease infinite",
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Continue with Google
          </button>
        </a>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideUp {
            from { transform: translateY(40px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }

          @keyframes gradientFlow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </div>
  );
}
