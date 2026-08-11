import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import "./App.css";

function AuthPage({
  title,
  buttonText,
  footer,
}: {
  title: string;
  buttonText: string;
  footer?: React.ReactNode;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(`${title} submitted`, { username, password });
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>{title}</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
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
  return (
    <AuthPage
      title="Register"
      buttonText="Submit"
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
