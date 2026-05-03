export default function TopBar({ onNewAssignment }) {
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 32px", height: "64px",
      background: "rgba(13,13,15,0.85)",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect width="28" height="28" rx="8" fill="#5b6ef5"/>
          <rect x="7" y="8" width="14" height="2" rx="1" fill="white"/>
          <rect x="7" y="13" width="10" height="2" rx="1" fill="rgba(255,255,255,0.6)"/>
          <rect x="7" y="18" width="12" height="2" rx="1" fill="rgba(255,255,255,0.4)"/>
          <circle cx="21" cy="19" r="4" fill="#f0b429"/>
          <rect x="20" y="17" width="2" height="2" rx="0.5" fill="#0d0d0f"/>
          <rect x="20" y="20" width="2" height="1" rx="0.5" fill="#0d0d0f"/>
        </svg>
        <span style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: "20px", fontWeight: 400,
          color: "#f0eeea", letterSpacing: "-0.01em"
        }}>EduTrack</span>
        <span style={{
          fontSize: "10px", fontWeight: 500,
          color: "#5b6ef5", background: "rgba(91,110,245,0.15)",
          padding: "2px 7px", borderRadius: "99px", letterSpacing: "0.05em"
        }}>BETA</span>
      </div>

      <button
        onClick={onNewAssignment}
        style={{
          display: "flex", alignItems: "center", gap: "7px",
          background: "#5b6ef5", color: "#fff",
          border: "none", borderRadius: "10px",
          padding: "9px 18px", fontSize: "13px", fontWeight: 600,
          fontFamily: "'DM Sans', sans-serif",
          cursor: "pointer", letterSpacing: "0.01em",
          transition: "all 0.2s ease",
          boxShadow: "0 0 0 0 rgba(91,110,245,0.4)",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = "#6b7ef8";
          e.currentTarget.style.transform = "translateY(-1px)";
          e.currentTarget.style.boxShadow = "0 8px 24px rgba(91,110,245,0.35)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = "#5b6ef5";
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 0 0 0 rgba(91,110,245,0.4)";
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        New Assignment
      </button>
    </header>
  );
}
