import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "../services/authService";

export default function HomePage() {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate("/login");
  }, [user, loading]);

  const handleLogout = async () => {
    await signOut();
    sessionStorage.clear();
    navigate("/login");
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="spinner spinner-blue" style={{ width: 36, height: 36 }} />
      </div>
    );
  }

  const displayName = profile?.name || user?.displayName || "User";
  const displayVillage = profile?.village || "";

  return (
    <div className="page" style={{ padding: 0 }}>
      {/* Header */}
      <div className="home-header" style={{ width: "100%" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <p className="home-greeting">Welcome back 👋</p>
            <p className="home-name">{displayName}</p>
            {displayVillage && (
              <p className="home-village">
                <span>📍</span> {displayVillage}
              </p>
            )}
          </div>
          <button
            onClick={handleLogout}
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "none",
              color: "#fff",
              padding: "8px 14px",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: "0.8rem",
              fontWeight: 600,
              fontFamily: "var(--font)",
            }}
          >
            Logout
          </button>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 24,
          }}
        >
          {[
            { label: "Orders", value: "0", icon: "📦" },
            { label: "Saved", value: "0", icon: "❤️" },
            { label: "Points", value: "0", icon: "⭐" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: "10px 0",
                textAlign: "center",
                backdropFilter: "blur(8px)",
              }}
            >
              <div style={{ fontSize: 20 }}>{stat.icon}</div>
              <div
                style={{ fontWeight: 800, fontSize: "1.1rem", color: "#fff" }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.7)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="home-body">
        {/* Success Banner */}
        <div
          className="alert alert-success"
          style={{ marginBottom: 20 }}
        >
          <span>✅</span>
          <span>
            Account successfully verified! आप अब Digital Gaon marketplace
            use कर सकते हैं।
          </span>
        </div>

        {/* Feature Cards */}
        {[
          {
            icon: "🛒",
            title: "बाज़ार",
            sub: "Local products खरीदें",
            bg: "#dbeafe",
          },
          {
            icon: "🌾",
            title: "किसान",
            sub: "Direct farm products",
            bg: "#d1fae5",
          },
          {
            icon: "🏪",
            title: "दुकान",
            sub: "आपकी पड़ोस की दुकान",
            bg: "#fef3c7",
          },
          {
            icon: "📞",
            title: "सहायता",
            sub: "Help & Support",
            bg: "#ede9fe",
          },
        ].map((card) => (
          <div className="home-card" key={card.title}>
            <div
              className="home-card-icon"
              style={{ background: card.bg }}
            >
              {card.icon}
            </div>
            <div>
              <p className="home-card-title">{card.title}</p>
              <p className="home-card-sub">{card.sub}</p>
            </div>
            <span
              style={{
                marginLeft: "auto",
                color: "var(--text-muted)",
                fontSize: "1.2rem",
              }}
            >
              ›
            </span>
          </div>
        ))}

        <p
          className="text-center text-sm text-muted"
          style={{ marginTop: 24 }}
        >
          🚧 More features coming soon!
        </p>
      </div>
    </div>
  );
}
