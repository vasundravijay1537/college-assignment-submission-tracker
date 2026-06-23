import React, { useState, useEffect } from "react";

export default function App() {
  const [page, setPage] = useState("dashboard");

  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    const saved = localStorage.getItem("assignments");
    if (saved) {
      setAssignments(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "assignments",
      JSON.stringify(assignments)
    );
  }, [assignments]);

  const addAssignment = () => {
    if (!title || !subject || !dueDate) {
      alert("Fill all fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status,
    };

    setAssignments([...assignments, newAssignment]);

    setTitle("");
    setSubject("");
    setDueDate("");
    setStatus("Pending");

    setPage("assignments");
  };

  const deleteAssignment = (id) => {
    setAssignments(
      assignments.filter((item) => item.id !== id)
    );
  };

  const total = assignments.length;

  const submitted = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;

  const pending = assignments.filter(
    (a) => a.status === "Pending"
  ).length;

  const overdue = assignments.filter(
    (a) =>
      new Date(a.dueDate) < new Date() &&
      a.status !== "Submitted"
  ).length;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>📚College Assignment Submission Tracker📚</h1>

        <nav>
          <button
            style={styles.navBtn}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>

          <button
            style={styles.navBtn}
            onClick={() => setPage("add")}
          >
            Add
          </button>

          <button
            style={styles.navBtn}
            onClick={() => setPage("assignments")}
          >
            Assignments
          </button>

          <button
            style={styles.navBtn}
            onClick={() => setPage("analytics")}
          >
            Analytics
          </button>
        </nav>
      </header>

      {/* DASHBOARD */}

{page === "dashboard" && (
  <div>
    <h2>Dashboard</h2>

    <div style={styles.grid}>
      <div style={styles.card}>
        <h3>Total</h3>
        <h1>{total}</h1>
      </div>

      <div style={styles.card}>
        <h3>Submitted</h3>
        <h1>{submitted}</h1>
      </div>

      <div style={styles.card}>
        <h3>Pending</h3>
        <h1>{pending}</h1>
      </div>

      <div style={styles.card}>
        <h3>Overdue</h3>
        <h1>{overdue}</h1>
      </div>
    </div>
  </div>
)}

      {/* ADD PAGE */}

      {page === "add" && (
        <div style={styles.formBox}>
          <h2>Add Assignment</h2>

          <input
            style={styles.input}
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            style={styles.input}
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <input
            style={styles.input}
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <select
            style={styles.input}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Submitted</option>
          </select>

          <button
            style={styles.saveBtn}
            onClick={addAssignment}
          >
            Save Assignment
          </button>
        </div>
      )}

      {/* ASSIGNMENT PAGE */}

      {page === "assignments" && (
        <div>
          <h2>Assignments</h2>

          <div style={styles.grid}>
            {assignments.map((item) => (
              <div key={item.id} style={styles.assignment}>
                <h3>{item.title}</h3>

                <p>📖 {item.subject}</p>

                <p>📅 {item.dueDate}</p>

                <p>📌 {item.status}</p>

                <button
                  style={styles.deleteBtn}
                  onClick={() =>
                    deleteAssignment(item.id)
                  }
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ANALYTICS */}

      {page === "analytics" && (
        <div>
          <h2>Analytics</h2>

          <div style={styles.analyticsCard}>
            <h3>Completion Rate</h3>

            <h1>
              {total === 0
                ? 0
                : Math.round(
                    (submitted / total) * 100
                  )}
              %
            </h1>
          </div>

          <div style={styles.analyticsCard}>
            <h3>Pending Work</h3>

            <h1>{pending}</h1>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    fontFamily: "Arial, sans-serif",
    background: "#0F172A",
    minHeight: "100vh",
    color: "#F8FAFC",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  navBtn: {
    margin: 5,
    padding: 10,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    background: "#6366F1",
    color: "white",
    fontWeight: "bold",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(250px,1fr))",
    gap: 20,
  },

  card: {
    background: "#1E293B",
    padding: 20,
    borderRadius: 15,
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },

  formBox: {
    background: "#1E293B",
    padding: 30,
    borderRadius: 15,
    maxWidth: 500,
    margin: "auto",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },

  input: {
    width: "100%",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    border: "1px solid #334155",
    background: "#0F172A",
    color: "#F8FAFC",
    boxSizing: "border-box",
  },

  saveBtn: {
    width: "100%",
    padding: 12,
    border: "none",
    borderRadius: 10,
    background: "#10B981",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },

  assignment: {
    background: "#1E293B",
    padding: 20,
    borderRadius: 15,
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },

  deleteBtn: {
    marginTop: 10,
    padding: 10,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    background: "#EF4444",
    color: "white",
    fontWeight: "bold",
  },

  analyticsCard: {
    background: "#1E293B",
    padding: 30,
    marginBottom: 20,
    borderRadius: 15,
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },
};