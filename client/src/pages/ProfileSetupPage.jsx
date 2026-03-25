import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { saveProfile } from "../services/profileService";
import { getStoredPhone } from "../services/authService";

export default function ProfileSetupPage() {
  const navigate = useNavigate();
  const { user, refreshProfile } = useAuth();
  const [name, setName] = useState("");
  const [village, setVillage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const phone = user?.phoneNumber || getStoredPhone() || "";

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "पूरा नाम दर्ज करें।";
    else if (name.trim().length < 2) e.name = "नाम कम से कम 2 अक्षर का होना चाहिए।";
    if (!village.trim()) e.village = "गांव/शहर का नाम दर्ज करें।";
    return e;
  };

  const handleSave = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    if (!user) {
      toast.error("Session expire हो गया। दोबारा login करें।");
      navigate("/login");
      return;
    }

    setLoading(true);
    const result = await saveProfile(user.uid, {
      name: name.trim(),
      village: village.trim(),
      phone,
    });
    setLoading(false);

    if (result.success) {
      await refreshProfile();
      toast.success("Profile save हो गई! 🎉");
      navigate("/home");
    } else {
      toast.error(result.error);
    }
  };

  return (
    <div className="page">
      <div className="page-hero">
        <div className="hero-icon">👤</div>
        <h1 className="hero-title">Profile बनाएं</h1>
        <p className="hero-subtitle">आपकी जानकारी सुरक्षित है</p>
        <div className="steps">
          <div className="step-dot done" />
          <div className="step-line" />
          <div className="step-dot done" />
          <div className="step-line" />
          <div className="step-dot active" />
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: 4 }}>
          अपनी जानकारी भरें
        </h2>
        <p className="text-sm text-muted" style={{ marginBottom: 24 }}>
          यह सिर्फ एक बार करना है
        </p>

        {/* Full Name */}
        <div className="form-group">
          <label>पूरा नाम *</label>
          <div className={`input-wrapper ${errors.name ? "error-border" : ""}`}>
            <span className="input-icon">👤</span>
            <input
              type="text"
              placeholder="जैसे: Ramesh Kumar"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
              }}
            />
          </div>
          {errors.name && (
            <p className="text-sm mt-1" style={{ color: "var(--error)" }}>
              ⚠️ {errors.name}
            </p>
          )}
        </div>

        {/* Village */}
        <div className="form-group">
          <label>गांव / शहर *</label>
          <div className={`input-wrapper ${errors.village ? "error-border" : ""}`}>
            <span className="input-icon">📍</span>
            <input
              type="text"
              placeholder="जैसे: Rampur, UP"
              value={village}
              onChange={(e) => {
                setVillage(e.target.value);
                if (errors.village) setErrors((prev) => ({ ...prev, village: "" }));
              }}
            />
          </div>
          {errors.village && (
            <p className="text-sm mt-1" style={{ color: "var(--error)" }}>
              ⚠️ {errors.village}
            </p>
          )}
        </div>

        {/* Phone — read only */}
        <div className="form-group">
          <label>मोबाइल नंबर</label>
          <div className="input-wrapper">
            <span className="input-icon">📱</span>
            <input
              type="tel"
              value={phone}
              readOnly
              style={{ color: "var(--text-secondary)", cursor: "not-allowed" }}
            />
            <span
              style={{
                padding: "0 12px",
                fontSize: "12px",
                color: "var(--success)",
                fontWeight: 700,
              }}
            >
              ✓ Verified
            </span>
          </div>
        </div>

        <div
          className="alert alert-info mt-2"
          style={{ marginBottom: 20 }}
        >
          <span>ℹ️</span>
          <span>आपकी जानकारी केवल marketplace में उपयोग होगी</span>
        </div>

        <button
          className="btn btn-primary"
          onClick={handleSave}
          disabled={loading || !name || !village}
        >
          {loading ? <div className="spinner" /> : "💾"}
          {loading ? "Save हो रहा है..." : "Profile Save करें"}
        </button>
      </div>
    </div>
  );
}
