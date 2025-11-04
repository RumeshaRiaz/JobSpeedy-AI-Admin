import React, { useState } from "react";
import backgroundImg from "../assets/background.png";
import waveImg from "../assets/wave.png";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { t } from "../utils/i18n";

const LoginPage = () => {
  const navigate = useNavigate();
  const { language, toggleLanguage } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Login failed" }));
        throw new Error(err.error || "Login failed");
      }
      await res.json();
      // Mark authenticated so navbar and upload gate recognize login
      try {
        localStorage.setItem('isAuthenticated', 'true');
        window.dispatchEvent(new Event('storage'));
      } catch (_) {}
      // Navigate to dashboard
      navigate("/dashboard");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Language Switcher */}
      <button 
        style={styles.languageBtn} 
        onClick={toggleLanguage}
        title={t(language, 'common.language')}
      >
        🌐 {language.toUpperCase()}
      </button>

      {/* Left Side */}
      <div style={styles.leftSection}>
        <div style={styles.logoText}>JOBspeedy AI</div>
        <p style={styles.quote}>
          {t(language, 'login.quote')}
        </p>
      </div>

      {/* Right Side - Login Form */}
      <div style={styles.rightSection}>
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>{t(language, 'login.title')}</h2>

          <div style={styles.formGroup}>
            <label style={styles.label}>{t(language, 'login.email')}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              placeholder="example@email.com"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>{t(language, 'login.password')}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              placeholder="********"
            />
          </div>

          <div style={styles.forgotPassword}>
            <button type="button" style={styles.forgotLink}>
              Forgot Password?
            </button>
          </div>

          <button style={styles.loginBtn} onClick={handleLogin}>
            {loading ? "LOADING..." : t(language, 'login.login')}
          </button>
          {error && (
            <div style={{ color: "#b00020", marginTop: "10px", fontSize: "12px" }}>
              {error}
            </div>
          )}

          <div style={styles.register}>
            {t(language, 'login.dontHaveAccount')}{" "}
            <Link to="/register" style={styles.registerLink}>
              {t(language, 'login.signUp')}
            </Link>
          </div>
        </div>
      </div>

      {/* Background Image */}
      <img src={backgroundImg} alt="Background" style={styles.background} />
      {/* Wave */}
      <div style={styles.waveContainer}>
        <img src={waveImg} alt="wave background" style={styles.wave} />
      </div>
    </div>
  );
};

const styles = {
  page: {
    display: "flex",
    height: "100vh",
    overflow: "hidden",
    fontFamily: "'Poppins', sans-serif",
    position: "relative",
    backgroundColor: "#f6f7ff",
  },
  languageBtn: {
    position: "absolute",
    top: "20px",
    right: "20px",
    zIndex: 1000,
    background: "white",
    color: "#2e236c",
    border: "1px solid #ddd",
    borderRadius: "25px",
    padding: "8px 16px",
    cursor: "pointer",
    transition: "all 0.15s ease",
    fontWeight: 500,
    fontSize: "14px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  background: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: -1,
    opacity: 0.25,
  },
  waveContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    textAlign: "center",
    zIndex: -1,
    pointerEvents: "none",
  },
  wave: { width: "100%", height: "auto", display: "block" },
  leftSection: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
    color: "#3b2e91",
    textAlign: "center",
    padding: "40px",
  },
  logoText: {
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    fontSize: "48px",
    fontWeight: "600",
    background: "linear-gradient(135deg, #00B2FF 0%, #0083FF 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    letterSpacing: "-0.5px",
    lineHeight: "1.2",
    marginBottom: "20px",
  },
  quote: {
    fontSize: "16px",
    lineHeight: "1.6",
    letterSpacing: "1px",
    fontWeight: "600",
    color: "#2e236c",
    maxWidth: "320px",
  },
  rightSection: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#a9bbd9",
  },
  formBox: {
    backgroundColor: "#a9bbd9",
    padding: "40px",
    borderRadius: "8px",
    width: "350px",
    color: "#1b1b3a",
  },
  formTitle: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "30px",
    color: "#1b1b3a",
    textAlign: "center",
  },
  formGroup: { marginBottom: "20px" },
  label: {
    display: "block",
    fontSize: "12px",
    letterSpacing: "1px",
    fontWeight: "600",
    color: "#1b1b3a",
    marginBottom: "8px",
  },
  input: {
    width: "100%",
    padding: "10px 0",
    border: "none",
    borderBottom: "1px solid #1b1b3a",
    background: "transparent",
    fontSize: "14px",
    outline: "none",
  },
  forgotPassword: {
    textAlign: "right",
    marginBottom: "25px",
  },
  forgotLink: {
    fontSize: "12px",
    color: "#1b1b3a",
    textDecoration: "none",
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  loginBtn: {
    backgroundColor: "#0477BF",
    color: "#fff",
    border: "none",
    borderRadius: "30px",
    padding: "12px 0",
    width: "100%",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
  },
  register: {
    marginTop: "20px",
    textAlign: "center",
    fontSize: "13px",
  },
  registerLink: {
    color: "#0477BF",
    fontWeight: "600",
    textDecoration: "none",
  },
};

export default LoginPage;
