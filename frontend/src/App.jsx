
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:5000";

function App() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingIds, setUpdatingIds] = useState([]);

  // Fetch members from backend
  const fetchMembers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/members`);

      if (!response.ok) {
        throw new Error("Failed to fetch team members");
      }

      const data = await response.json();
      setMembers(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load members when page opens
  useEffect(() => {
    fetchMembers();
  }, []);

  // Update availability
  const toggleAvailability = async (member) => {
    if (updatingIds.includes(member.id)) return;

    setUpdatingIds((prev) => [...prev, member.id]);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/members/${member.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            available: !member.available,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Update failed");
      }

      // Update UI only after server confirmation
      setMembers((prev) =>
        prev.map((item) =>
          item.id === member.id ? data.member : item
        )
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingIds((prev) =>
        prev.filter((id) => id !== member.id)
      );
    }
  };

  const availableCount = members.filter(
    (member) => member.available
  ).length;
  const availabilityPercentage =
  members.length > 0
    ? Math.round((availableCount / members.length) * 100)
    : 0;

  return (
    <div className="app-container">

      <header className="header">
        <div>
          <h1>Team Availability Tracker</h1>
          <p>Manage your team's availability in real time.</p>
        </div>
      </header>

      <section className="stats-section">
        <div className="stat-card">
          <span className="stat-label">Available Members</span>
          <h2>{availableCount}</h2>
          <span className="stat-description">
            Out of {members.length} team members
          </span>
        </div>

        <div className="stat-card total-card">
          <span className="stat-label">Total Members</span>
          <h2>{members.length}</h2>
          <span className="stat-description">
            Registered team members
          </span>
        </div>
      </section>

      <section className="team-section">
        <div className="section-heading">
          <div>
            <h2>Our Team</h2>
            <p>View and manage member status</p>
          </div>
        </div>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        {loading ? (<div className="loading-container">
  <div className="spinner"></div>
  <p>Loading team members...</p>
</div>
        ) : members.length === 0 ? (
          <p className="loading">No team members found.</p>
        ) : (
          <div className="members-grid">

            {members.map((member) => {
              const isUpdating = updatingIds.includes(member.id);

              return (
                <div
                  key={member.id}
                  className={`member-card ${
                    member.available ? "available" : "unavailable"
                  }`}
                >
                  <div className="member-top">
                    <div className="avatar">
                      {member.name.charAt(0).toUpperCase()}
                    </div>

                    <span className={`status-badge ${
                      member.available ? "online" : "offline"
                    }`}>
                      {member.available ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  <div className="member-info">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>

                  <div className="member-footer">
                    <span>
                      {isUpdating
                        ? "Updating..."
                        : "Availability"}
                    </span>

                    <button
                      type="button"
                      className={`toggle-switch ${
                        member.available ? "active" : ""
                      }`}
                      onClick={() => toggleAvailability(member)}
                      disabled={isUpdating}
                      role="switch"
                      aria-checked={member.available}
                      aria-label={`Change ${member.name}'s availability`}
                    >
                      <span className="toggle-circle"></span>
                    </button>
                  </div>
                </div>
              );
            })}

          </div>
        )}
      </section>

      <footer>
        <p>Team Availability Tracker | Built with React & Flask</p>
      </footer>

    </div>
  );
}

export default App;
