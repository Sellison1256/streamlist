import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/";

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 20 }}>
      <div
        style={{
          width: "min(560px, 100%)",
          padding: 26,
          borderRadius: 14,
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(0,0,0,0.25)"
        }}
      >
        <h1 style={{ margin: 0, fontSize: 28 }}>StreamList</h1>
        <p style={{ marginTop: 8, opacity: 0.85, lineHeight: 1.4 }}>
          Sign in to access your lists, cart, and checkout. If you are not signed in, the app will
          keep you on this screen.
        </p>

        <div style={{ marginTop: 18 }}>
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              const token = credentialResponse?.credential;
              if (!token) return;

              const decoded = jwtDecode(token);

              login({
                name: decoded?.name || "User",
                email: decoded?.email || "",
                picture: decoded?.picture || "",
                token
              });

              navigate(from, { replace: true });
            }}
            onError={() => {
              alert("Login failed. Please try again.");
            }}
            useOneTap={false}
          />
        </div>

        <p style={{ marginTop: 18, fontSize: 13, opacity: 0.75 }}>
          Note: This is a course demo login flow. In a production environment, tokens would be
          validated server-side and sessions would be managed more formally.
        </p>
      </div>
    </div>
  );
}
