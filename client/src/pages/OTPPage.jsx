import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { verifyOTP, sendOTP, getStoredPhone } from "../services/authService";
import { getUserProfile } from "../services/profileService";
import { useAuth } from "../context/AuthContext";

export default function OTPPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputsRef = useRef([]);
  const phone = getStoredPhone();

  // Countdown timer for resend
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const maskedPhone = phone
    ? phone.slice(0, phone.length - 6) + "******" + phone.slice(-2)
    : "";

  const handleChange = (val, idx) => {
    if (!/^\d*$/.test(val)) return;
    const updated = [...otp];
    updated[idx] = val.slice(-1);
    setOtp(updated);
    if (val && idx < 5) inputsRef.current[idx + 1]?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const updated = [...otp];
    for (let i = 0; i < 6; i++) updated[i] = pasted[i] || "";
    setOtp(updated);
    inputsRef.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleVerify = async () => {
    setError("");
    const code = otp.join("");
    if (code.length !== 6) {
      setError("OTP 6 अंकों का होना चाहिए।");
      return;
    }
    setLoading(true);
    const result = await verifyOTP(code);
    if (result.success) {
      toast.success("OTP verified! ✅");
      const profileResult = await getUserProfile(result.user.uid);
      if (profileResult.exists) {
        navigate("/home");
      } else {
        navigate("/profile-setup");
      }
    } else {
      setError(result.error);
      // Clear OTP on error
      setOtp(["", "", "", "", "", ""]);
      inputsRef.current[0]?.focus();
    }
    setLoading(false);
  };

  const handleResend = async () => {
    if (!canResend) return;
    setCanResend(false);
    setCountdown(30);
    setError("");
    const result = await sendOTP(phone);
    if (result.success) {
      toast.success("OTP दोबारा भेजा गया!");
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="page">
      <div className="page-hero">
        <div className="hero-icon">🔐</div>
        <h1 className="hero-title">OTP Verify करें</h1>
        <p className="hero-subtitle">आपके नंबर पर OTP भेजा गया है</p>
        <div className="steps">
          <div className="step-dot done" />
          <div className="step-line" />
          <div className="step-dot active" />
          <div className="step-line" />
          <div className="step-dot" />
        </div>
      </div>

      <div className="card">
        <div className="phone-badge">
          <span>📱</span>
          <span>{maskedPhone || "आपका नंबर"}</span>
        </div>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <div className="form-group">
          <label>6-अंकी OTP दर्ज करें</label>
          <div className="otp-grid" onPaste={handlePaste}>
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => (inputsRef.current[i] = el)}
                className={`otp-box ${digit ? "filled" : ""}`}
                type="tel"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                autoFocus={i === 0}
              />
            ))}
          </div>
        </div>

        <button
          className="btn btn-primary mt-3"
          onClick={handleVerify}
          disabled={loading || otp.join("").length < 6}
        >
          {loading ? <div className="spinner" /> : "✅"}
          {loading ? "Verify हो रहा है..." : "OTP Verify करें"}
        </button>

        <div className="resend-row">
          {canResend ? (
            <button className="resend-btn" onClick={handleResend}>
              OTP दोबारा भेजें
            </button>
          ) : (
            <span className="countdown">
              {countdown}s में दोबारा भेज सकते हैं
            </span>
          )}
        </div>

        <button
          className="btn btn-ghost mt-2"
          onClick={() => navigate("/login")}
        >
          ← नंबर बदलें
        </button>
      </div>
    </div>
  );
}
