import { useState } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const PRIORITY_COLORS = { Low: "#34d399", Medium: "#f0b429", High: "#f87171" };
const SUBJECT_HUES = {
  Mathematics: "#5b6ef5", Physics: "#a78bfa", Chemistry: "#34d399",
  Biology: "#4ade80", History: "#f0b429", Literature: "#f472b6",
  "Computer Science": "#38bdf8", Economics: "#fb923c", Art: "#e879f9", Music: "#fb7185"
};

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

function toYMD(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function Article({ assignments, onToggle, onDelete }) {
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(null);
  const [filter, setFilter] = useState("All");

  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDayOfMonth(calYear, calMonth);

  const assignmentsByDate = assignments.reduce((acc, a) => {
    if (!acc[a.dueDate]) acc[a.dueDate] = [];
    acc[a.dueDate].push(a);
    return acc;
  }, {});

  const prevMonth = () => {
    if (calMonth === 0) { setCalYear(y => y - 1); setCalMonth(11); }
    else setCalMonth(m => m - 1);
    setSelectedDate(null);
  };

  const nextMonth = () => {
    if (calMonth === 11) { setCalYear(y => y + 1); setCalMonth(0); }
    else setCalMonth(m => m + 1);
    setSelectedDate(null);
  };

  const todayStr = toYMD(today);
  const filters = ["All", "Pending", "Done"];

  const visibleAssignments = assignments.filter(a => {
    if (selectedDate && a.dueDate !== selectedDate) return false;
    if (filter === "Pending") return !a.done;
    if (filter === "Done") return a.done;
    return true;
  });

  const panelStyle = {
    background: "#14141a", border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "20px", overflow: "hidden",
  };

  const sectionLabel = {
    fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", color: "#555"
  };

  return (
    <div className="fade-up" style={{
      display: "grid", gridTemplateColumns: "380px 1fr", gap: "20px", alignItems: "start"
    }}>
      <div style={panelStyle}>
        <div style={{ padding: "24px 24px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
            <button onClick={prevMonth} style={navBtnStyle}>‹</button>
            <span style={{ fontFamily: "'Instrument Serif', serif", color: "#f0eeea", fontSize: "18px" }}>
              {MONTHS[calMonth]} {calYear}
            </span>
            <button onClick={nextMonth} style={navBtnStyle}>›</button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px", marginBottom: "4px" }}>
            {DAYS.map(d => (
              <div key={d} style={{ textAlign: "center", fontSize: "10px", fontWeight: 600, color: "#444", padding: "6px 0", letterSpacing: "0.05em" }}>{d}</div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px" }}>
            {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const dayAssignments = assignmentsByDate[dateStr] || [];
              const isToday = dateStr === todayStr;
              const isSelected = dateStr === selectedDate;
              const hasDue = dayAssignments.length > 0;

              return (
                <div
                  key={day}
                  onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                  style={{
                    position: "relative",
                    aspectRatio: "1",
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    borderRadius: "8px", cursor: hasDue ? "pointer" : "default",
                    background: isSelected ? "#5b6ef5" : isToday ? "rgba(91,110,245,0.15)" : "transparent",
                    border: isToday && !isSelected ? "1px solid rgba(91,110,245,0.4)" : "1px solid transparent",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={e => !isSelected && (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
                  onMouseLeave={e => !isSelected && (e.currentTarget.style.background = isToday ? "rgba(91,110,245,0.15)" : "transparent")}
                >
                  <span style={{ fontSize: "12px", fontWeight: isToday ? 600 : 400, color: isSelected ? "#fff" : isToday ? "#5b6ef5" : "#bbb" }}>
                    {day}
                  </span>
                  {hasDue && (
                    <div style={{ display: "flex", gap: "2px", marginTop: "2px" }}>
                      {dayAssignments.slice(0, 3).map((a, idx) => (
                        <div key={idx} style={{
                          width: "4px", height: "4px", borderRadius: "99px",
                          background: isSelected ? "rgba(255,255,255,0.8)" : (SUBJECT_HUES[a.subject] || "#5b6ef5"),
                          animation: "dotPop 0.3s ease both",
                          animationDelay: `${idx * 0.05}s`,
                        }} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ padding: "16px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {Object.entries(SUBJECT_HUES).slice(0, 5).map(([subject, color]) => {
              const count = assignments.filter(a => a.subject === subject).length;
              if (!count) return null;
              return (
                <div key={subject} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "99px", background: color }} />
                    <span style={{ fontSize: "12px", color: "#888" }}>{subject}</span>
                  </div>
                  <span style={{ fontSize: "11px", color: "#555", fontWeight: 600 }}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={panelStyle}>
        <div style={{ padding: "24px 24px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", color: "#f0eeea", fontSize: "22px", fontWeight: 400 }}>
              {selectedDate ? `Due ${new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric" })}` : "All Assignments"}
            </h2>
            <p style={{ fontSize: "12px", color: "#555", marginTop: "2px" }}>
              {visibleAssignments.length} task{visibleAssignments.length !== 1 ? "s" : ""}
              {selectedDate && <button onClick={() => setSelectedDate(null)} style={{ background: "none", border: "none", color: "#5b6ef5", fontSize: "12px", cursor: "pointer", marginLeft: "8px" }}>Clear ×</button>}
            </p>
          </div>

          <div style={{ display: "flex", background: "rgba(255,255,255,0.04)", borderRadius: "10px", padding: "3px", gap: "2px" }}>
            {filters.map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                background: filter === f ? "#5b6ef5" : "transparent",
                border: "none", borderRadius: "7px", padding: "6px 14px",
                color: filter === f ? "#fff" : "#666", fontSize: "12px", fontWeight: 500,
                fontFamily: "'DM Sans', sans-serif", cursor: "pointer", transition: "all 0.15s",
              }}>{f}</button>
            ))}
          </div>
        </div>

        <div style={{ padding: "16px 24px 24px", display: "flex", flexDirection: "column", gap: "10px", maxHeight: "calc(100vh - 200px)", overflowY: "auto" }}>
          {visibleAssignments.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0" }}>
              <div style={{ fontSize: "40px", marginBottom: "12px" }}>📋</div>
              <p style={{ color: "#444", fontSize: "14px" }}>No assignments here yet</p>
            </div>
          ) : (
            visibleAssignments.map((a, idx) => {
              const isOverdue = !a.done && a.dueDate < todayStr;
              const subjectColor = SUBJECT_HUES[a.subject] || "#5b6ef5";
              return (
                <div key={a.id} className="fade-up" style={{
                  background: "#18181d", border: `1px solid ${a.done ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: "14px", padding: "16px 18px",
                  display: "flex", alignItems: "flex-start", gap: "14px",
                  animationDelay: `${idx * 0.04}s`,
                  opacity: a.done ? 0.5 : 1, transition: "opacity 0.2s",
                }}>
                  <button onClick={() => onToggle(a.id)} style={{
                    flexShrink: 0, marginTop: "2px",
                    width: "20px", height: "20px", borderRadius: "6px",
                    border: a.done ? "none" : "2px solid rgba(255,255,255,0.15)",
                    background: a.done ? "#5b6ef5" : "transparent",
                    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.15s",
                  }}>
                    {a.done && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </button>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "14px", fontWeight: 500, color: a.done ? "#555" : "#f0eeea", textDecoration: a.done ? "line-through" : "none" }}>
                        {a.title}
                      </span>
                      <span style={{ fontSize: "10px", fontWeight: 600, padding: "2px 8px", borderRadius: "99px", background: `${subjectColor}20`, color: subjectColor, letterSpacing: "0.03em" }}>
                        {a.subject}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "11px", color: isOverdue ? "#f87171" : "#555", display: "flex", alignItems: "center", gap: "4px" }}>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/><path d="M6 3v3l2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                        {isOverdue ? "Overdue · " : ""}{new Date(a.dueDate + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                      <span style={{ fontSize: "11px", color: PRIORITY_COLORS[a.priority], display: "flex", alignItems: "center", gap: "4px" }}>
                        <div style={{ width: "5px", height: "5px", borderRadius: "99px", background: PRIORITY_COLORS[a.priority] }} />
                        {a.priority}
                      </span>
                    </div>

                    {a.notes && (
                      <p style={{ fontSize: "12px", color: "#555", marginTop: "8px", lineHeight: "1.5" }}>
                        {a.notes}
                      </p>
                    )}
                  </div>

                  <button onClick={() => onDelete(a.id)} style={{
                    flexShrink: 0, background: "none", border: "none",
                    color: "#333", cursor: "pointer", fontSize: "16px", padding: "2px",
                    transition: "color 0.15s", lineHeight: 1,
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = "#f87171"}
                  onMouseLeave={e => e.currentTarget.style.color = "#333"}
                  >×</button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

const navBtnStyle = {
  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.06)",
  borderRadius: "8px", width: "32px", height: "32px", color: "#888",
  cursor: "pointer", fontSize: "18px", display: "flex", alignItems: "center", justifyContent: "center",
};
