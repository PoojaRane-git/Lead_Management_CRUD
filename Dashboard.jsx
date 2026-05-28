import React, { useEffect, useState } from "react";
import Form from "./Form";
import "./dashboard.css";
import axios from "axios";

function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [view, setView] = useState("cards");

  const [totalLeads, setTotalLeads] = useState(0);
  const [qualifiedDeals, setQualifiedDeals] = useState(0);
  const [lostDeals, setLostDeals] = useState(0);
  const [wonLeads, setWonLeads] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:3004/totalLeads")
      .then((res) => setTotalLeads(res.data))
      .catch((err) => console.error("Error fetching total leads:", err));

    axios
      .get("http://localhost:3004/QaulifiedDeals")
      .then((res) => setQualifiedDeals(res.data))
      .catch((err) => console.error("Error fetching qualified deals:", err));

    axios
      .get("http://localhost:3004/lostdeals")
      .then((res) => setLostDeals(res.data))
      .catch((err) => console.error("Error fetching lost deals:", err));

    axios
      .get("http://localhost:3004/wonleads")
      .then((res) => setWonLeads(res.data))
      .catch((err) => console.error("Error fetching won leads:", err));
  }, []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Lead Management Dashboard</h1>
      </header>

      <div className="dashboard-layout">
        <div className="content-area">
          {view === "cards" && (
            <>
              <h2 className="section-title">Performance Overview</h2>

              <div className="metrics-grid">
                <div className="metric-card total">
                  <h3>Total Leads</h3>
                  <p>{totalLeads}</p>
                </div>

                <div className="metric-card interested">
                  <h3>Interested</h3>
                  <p>{qualifiedDeals}</p>
                </div>

                <div className="metric-card lost">
                  <h3>Not Interested</h3>
                  <p>{lostDeals}</p>
                </div>

                <div className="metric-card converted">
                  <h3>Converted</h3>
                  <p>{wonLeads}</p>
                </div>
              </div>
            </>
          )}

          <Form setLeads={setLeads} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;