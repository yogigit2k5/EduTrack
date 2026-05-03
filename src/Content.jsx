import { useState, useEffect } from "react";
import Article from "./Article";

const SUBJECTS = ["Mathematics", "Physics", "Chemistry", "Biology", "History", "Literature", "Computer Science", "Economics", "Art", "Music"];
const PRIORITIES = ["Low", "Medium", "High"];
const PRIORITY_COLORS = { Low: "#34d399", Medium: "#f0b429", High: "#f87171" };

function Modal({ onClose, onSave }) {
  const [form, setForm] = useState({
    title: "", subject: SUBJECTS[0], dueDate: "", priority: "Medium", notes: ""
  });

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSave = () => {
    if (!form.title.trim() || !form.dueDate) return;
    onSave({ ...form, id: Date.now(), createdAt: new Date().toISOString(), done: false });
    onClose();
  };

  const fieldStyle = {
    width: "100%", background: "#18181d", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px", padding: "11px 14px", color: "#f0eeea",
    fontSize: "14px", fontFamily: "'DM Sans', sans-serif",
    outline: "none", transition: "border-color 0.2s",
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "16px",
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="scale-in" style={{
        background: "#14141a", border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "20px", padding: "32px", width: "100%", maxWidth: "480px",
        boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
          <h2 style={{ fontFamily: "'Instrument Serif', serif", color: "#f0eeea", fontSize: "22px", fontWeight: 400 }}>
            New Assignment
          </h2>
          <button onClick={onClose} style={{
            background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "8px",
            width: "32px", height: "32px", color: "#888", cursor: "pointer", fontSize: "18px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>×</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#666", letterSpacing: "0.08em", marginBottom: "8px" }}>TITLE *</label>
            <input
              value={form.title} onChange={e => set("title", e.target.value)}
              placeholder="e.g. Chapter 5 Essay"
              style={fieldStyle}
              onFocus={e => e.target.style.borderColor = "#5b6ef5"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#666", letterSpacing: "0.08em", marginBottom: "8px" }}>SUBJECT</label>
              <select
                value={form.subject} onChange={e => set("subject", e.target.value)}
                style={{ ...fieldStyle, appearance: "none", cursor: "pointer" }}
              >
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#666", letterSpacing: "0.08em", marginBottom: "8px" }}>PRIORITY</label>
              <select
                value={form.priority} onChange={e => set("priority", e.target.value)}
                style={{ ...fieldStyle, appearance: "none", cursor: "pointer" }}
              >
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#666", letterSpacing: "0.08em", marginBottom: "8px" }}>DUE DATE *</label>
            <input
              type="date" value={form.dueDate} onChange={e => set("dueDate", e.target.value)}
              style={{ ...fieldStyle, colorScheme: "dark" }}
              onFocus={e => e.target.style.borderColor = "#5b6ef5"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#666", letterSpacing: "0.08em", marginBottom: "8px" }}>NOTES</label>
            <textarea
              value={form.notes} onChange={e => set("notes", e.target.value)}
              placeholder="Any additional details..."
              rows={3}
              style={{ ...fieldStyle, resize: "vertical" }}
              onFocus={e => e.target.style.borderColor = "#5b6ef5"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "24px" }}>
          <button onClick={onClose} style={{
            flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "10px", padding: "12px", color: "#888", fontSize: "14px", fontWeight: 500,
            fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
          }}>Cancel</button>
          <button onClick={handleSave} style={{
            flex: 2, background: "#5b6ef5", border: "none", borderRadius: "10px",
            padding: "12px", color: "#fff", fontSize: "14px", fontWeight: 600,
            fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
            opacity: (!form.title.trim() || !form.dueDate) ? 0.5 : 1,
            transition: "opacity 0.2s",
          }}>Save Assignment</button>
        </div>
      </div>
    </div>
  );
}

export default function Content({ showForm, setShowForm }) {
  const [assignments, setAssignments] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("edutrack-assignments") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("edutrack-assignments", JSON.stringify(assignments));
  }, [assignments]);

  const addAssignment = (a) => setAssignments(prev => [a, ...prev]);
  const toggleDone = (id) => setAssignments(prev => prev.map(a => a.id === id ? { ...a, done: !a.done } : a));
  const deleteAssignment = (id) => setAssignments(prev => prev.filter(a => a.id !== id));

  return (
    <main style={{ padding: "32px", maxWidth: "1400px", margin: "0 auto" }}>
      {showForm && (
        <Modal onClose={() => setShowForm(false)} onSave={addAssignment} />
      )}
      <Article
        assignments={assignments}
        onToggle={toggleDone}
        onDelete={deleteAssignment}
      />
    </main>
  );
}
