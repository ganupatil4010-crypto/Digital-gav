import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { sendOTP } from "../services/authService";

const COUNTRY_CODES = [
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+1", flag: "🇺🇸", name: "USA" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fullPhone = `${countryCode}${phone.replace(/\D/g, "")}`;

  const validatePhone = (num) => {
    const digits = num.replace(/\D/g, "");
    if (countryCode === "+91") return digits.length === 10;
    return digits.length >= 7 && digits.length <= 15;
  };

  const handleSend = async () => {
    setError("");
    if (!validatePhone(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }
    setLoading(true);
    const result = await sendOTP(fullPhone);
    setLoading(false);
    if (result.success) {
      toast.success("OTP sent successfully!");
      navigate("/otp");
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="page">
      <div className="page-hero">
        <div className="hero-icon">🏪</div>
        <h1 className="hero-title">Digital Gaon</h1>
        <p className="hero-subtitle">अपना स्थानीय बाज़ार, आपकी मुट्ठी में</p>
        <div className="steps">
          <div className="step-dot active" />
          <div className="step-line" />
          <div className="step-dot" />
          <div className="step-line" />
          <div className="step-dot" />
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: 4 }}>
          Login करें
        </h2>
        <p className="text-sm text-muted" style={{ marginBottom: 24 }}>
          अपना मोबाइल नंबर दर्ज करें
        </p>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <div className="form-group">
          <label>मोबाइल नंबर</label>
          <div className="input-wrapper" style={{ flexDirection: "column", padding: 0 }}>
            <div style={{ display: "flex", width: "100%" }}>
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                style={{
                  border: "none",
                  background: "var(--primary-light)",
                  padding: "14px 10px",
                  fontFamily: "var(--font)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "var(--primary)",
                  cursor: "pointer",
                  outline: "none",
                  borderRight: "2px solid var(--border)",
                }}
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                placeholder="9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={15}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                style={{ flex: 1, paddingLeft: 12 }}
              />
            </div>
          </div>
        </div>

        {/* reCAPTCHA container */}
        <div id="send-otp-btn" style={{ display: "none" }} />

        <button
          className="btn btn-primary mt-2"
          onClick={handleSend}
          disabled={loading || !phone}
        >
          {loading ? <div className="spinner" /> : "📲"}
          {loading ? "OTP भेजा जा रहा है..." : "OTP भेजें"}
        </button>

        <p className="text-center text-sm text-muted mt-4">
          नया account automatically बनेगा
        </p>
      </div>

      <p
        style={{
          marginTop: 32,
          fontSize: "0.78rem",
          color: "var(--text-muted)",
          textAlign: "center",
          padding: "0 24px",
        }}
      >
        Login करने से आप हमारी Terms of Service और Privacy Policy से सहमत होते हैं
      </p>
    </div>
  );
}
