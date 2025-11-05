import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [topUsers, setTopUsers] = useState([]);

  function handleLogout() {
    localStorage.removeItem("role");
    navigate("/login");
  }

  useEffect(() => {
    async function loadStats() {
      try {
        // send role header to backend auth middleware
        const res = await fetch("http://localhost:5000/api/admin/stats", {
          headers: {
            role: localStorage.getItem("role") || ""
          }
        });

        if (res.status === 401) {
          // backend said not authorized — redirect to login
          return navigate("/login");
        }

        const data = await res.json();

        // top users fetch (single place)
        const r2 = await fetch("http://localhost:5000/api/top-users", {
          headers: { role: localStorage.getItem("role") || "" } // optional: protect this too
        });
        const tt = await r2.json();

        setTopUsers(tt);
        setStats(data);
      } catch (err) {
        console.error("Error loading stats:", err);
      }
    }

    loadStats();
  }, [navigate]);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      navigate("/login");
    }
  }, [navigate]);

  if (!stats) return <h2 style={{ padding: 20 }}>Loading...</h2>;

  const totalUsers = stats.totalUsers;
  const avgCvScore = stats.avgCvScore;
  const totalAnalyses = stats.totalAnalyses;
  const feedbackCount = stats.feedbackCount;

  const pieData = [
    { name: "Paid Users", value: stats.paidUsers },
    { name: "Free Users", value: stats.freeUsers }
  ];
  const lineData = stats.monthlyAnalysis;
  const countryData = stats.countryUsers;

  const cardStyle = {
    flex: 1,
    background: "rgba(255,255,255,0.5)",
    padding: 20,
    borderRadius: 10,
    textAlign: "center",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    margin: 10
  };


  return (
    <div style={{ padding: 30 }} className="dashboard-container">

      <button
        onClick={handleLogout}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          background: "#ff4d4f",
          color: "#fff",
          border: "none",
          padding: "8px 18px",
          borderRadius: "6px",
          fontSize: "14px",
          cursor: "pointer",
          fontWeight: "500",
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          transition: "all 0.2s"
        }}
        onMouseOver={(e) => { e.target.style.background = "#e04142" }}
        onMouseOut={(e) => { e.target.style.background = "#ff4d4f" }}
      >
        Logout
      </button>


      <h1>Admin Analytics Dashboard</h1>

      <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        marginTop: "30px",
        //  background: "rgba(255,255,255,0.5)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 8px 25px rgba(0,0,0,0.08)",

      }} className="dashboard-container">



        <div style={cardStyle}>
          <h3>Total Users</h3>
          <h1>{totalUsers}</h1>
        </div>
        <div style={cardStyle}>
          <h3>Average CV Score</h3>
          <h1>{avgCvScore}</h1>
        </div>
        <div style={cardStyle}>
          <h3>Total CV Analyses</h3>
          <h1>{totalAnalyses}</h1>
        </div>
        <div style={cardStyle}>
          <h3>Feedback Count</h3>
          <h1>{feedbackCount}</h1>
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        marginTop: "40px",
      }} className="dashboard-container">


        <div
          className="kpi-card"

          style={{
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "25px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
            textAlign: "center",
            fontWeight: "600",
          }}
        >


          <h3>Paid vs Free</h3>
          <PieChart width={240} height={240}>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label >
              {pieData.map((_, i) => (
                <Cell key={i} fill={i === 0 ? "#4cd137" : "#273c75"} />
              ))}
            </Pie>
          </PieChart>
        </div>

        {/* Career Stage Breakdown */}
        <div
          className="kpi-card"
          style={{
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "25px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
            textAlign: "center",
            fontWeight: "600"
          }}
        >
          <h3>Career Stage </h3>
          <PieChart width={250} height={250}>
            <Pie
              data={stats?.careerStage || []}
              dataKey="value"
              nameKey="stage"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {(stats?.careerStage || []).map((_, i) => (
                <Cell key={i} fill={["#3498db", "#9b59b6", "#1abc9c"][i]} />
              ))}
            </Pie>
          </PieChart>


        </div>

        <div
          className="kpi-card"
          style={{
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "25px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
            textAlign: "center",
            fontWeight: "600"
          }}
        >
          <h3>Feedback Sentiments</h3>
          <PieChart width={250} height={250}>
            <Pie
              data={stats.feedbackAnalytics}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {stats.feedbackAnalytics.map((_, i) => (
                <Cell key={i} fill={["#2ecc71", "#f1c40f", "#e74c3c"][i]} />
              ))}
            </Pie>
          </PieChart>
        </div>



        <div
          className="kpi-card"
          style={{
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "25px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
            textAlign: "center",
            fontWeight: "600"
          }}
        >


          <h3>Monthly CV Analysis</h3>
          <LineChart width={250} height={250} data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="analyses" stroke="#e84118" strokeWidth={3} />
          </LineChart>
        </div>

        <div
          className="kpi-card"
          style={{
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "25px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
            textAlign: "center",
            fontWeight: "600"
          }}
        >

          <h3>Country wise distribution</h3>
          <PieChart width={240} height={240}>
            <Pie
              data={countryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {countryData.map((_, i) => (
                <Cell key={i} fill={["#3498db", "#9b59b6", "#1abc9c", "#f1c40f"][i]} />
              ))}
            </Pie>
          </PieChart>
        </div>

        {/* /* 🔹 Top Users Section */}

        <div
          className="kpi-card"
          style={{
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "25px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
            textAlign: "center",
            fontWeight: "600"
          }}
        >
          <h3 style={{ marginBottom: "10px" }}>Top Users by CV Score</h3>

          <table style={{
            width: "100%",

            borderCollapse: "collapse",
            textAlign: "left"
          }}>
            <thead>
              <tr style={{}}>
                <th style={{ padding: "8px" }}>Rank</th>
                <th style={{ padding: "8px" }}>Name</th>
                <th style={{ padding: "8px" }}>CV Score</th>
              </tr>
            </thead>
            <tbody>
              {topUsers.map((user, i) => (
                <tr key={i}>
                  <td style={{ padding: "8px" }}>{i + 1}</td>
                  <td style={{ padding: "8px" }}>{user.name}</td>
                  <td style={{ padding: "8px", fontWeight: "bold" }}>{user.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
