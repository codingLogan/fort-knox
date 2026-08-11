import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import "./App.css";

function AuthPage({
  title,
  buttonText,
  footer,
  onSubmit,
}: {
  title: string;
  buttonText: string;
  footer?: React.ReactNode;
  onSubmit?: (data: {
    email: string;
    password: string;
  }) => Promise<void> | void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = { email, password };
    if (onSubmit) {
      Promise.resolve(onSubmit(data)).catch((err) => console.error(err));
    } else {
      console.log(`${title} submitted`, data);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>{title}</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />

          <button type="submit">{buttonText}</button>
        </form>
        {footer}
      </section>
    </main>
  );
}

function LoginPage() {
  return (
    <AuthPage
      title="Login"
      buttonText="Sign In"
      footer={
        <div className="auth-footer">
          <span>Don't have an account?</span>
          <Link to="/register">Sign up</Link>
        </div>
      }
    />
  );
}

function RegisterPage() {
  const handleRegister = async (data: { email: string; password: string }) => {
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, password: data.password }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Register failed:", res.status, text);
        return;
      }

      const body = await res.json().catch(() => null);
      console.log("Registered:", body ?? "ok");
    } catch (err) {
      console.error("Register error:", err);
    }
  };

  return (
    <AuthPage
      title="Register"
      buttonText="Submit"
      onSubmit={handleRegister}
      footer={
        <div className="auth-footer">
          <span>Already have an account?</span>
          <Link to="/">Log In</Link>
        </div>
      }
    />
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
