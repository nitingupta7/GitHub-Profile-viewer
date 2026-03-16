import { useState, useEffect, useCallback } from "react";

function Body() {
  const [profiles, setProfiles] = useState([]);
  const [username, setUsername] = useState("");
  const [numberofProfile, setnumberofProfile] = useState("");
  const [error, setError] = useState("");

  // Fetch multiple users
  const generateProfiles = useCallback(async (count) => {
    try {
      setError("");

      const totalUsers = Number(count) || 10;
      const ran = Math.floor(1 + Math.random() * 10000);

      const response = await fetch(
        `https://api.github.com/users?since=${ran}&per_page=${totalUsers}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      setProfiles(data);
    } catch (err) {
      setError("Unable to fetch users");
    }
  }, []);

  // Search single user
  const searchUser = useCallback(async (name) => {
    try {
      setError("");

      if (!name.trim()) {
        setError("Please enter a username");
        return;
      }

      const response = await fetch(
        `https://api.github.com/users/${name.trim()}`
      );

      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();
      setProfiles([data]);
    } catch (err) {
      setError("User does not exist");
      setProfiles([]);
    }
  }, []);

  useEffect(() => {
    generateProfiles(10);
  }, [generateProfiles]);

  return (
    <main className="main-section">
      <section className="controls-section">
        <div className="controls-card">
          <h2 className="section-title">Explore GitHub Profiles</h2>
          <p className="section-text">
            Search for a specific username or generate random GitHub users.
          </p>

          <div className="controls-grid">
            <div className="control-box">
              <label className="input-label">Search by Username</label>
              <div className="input-group">
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter GitHub username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <button
                  className="btn btn-primary"
                  onClick={() => searchUser(username)}
                >
                  Search User
                </button>
              </div>
            </div>

            <div className="control-box">
              <label className="input-label">Generate Random Users</label>
              <div className="input-group">
                <input
                  type="number"
                  className="input-field"
                  placeholder="Enter number of users"
                  value={numberofProfile}
                  onChange={(e) => setnumberofProfile(e.target.value)}
                />
                <button
                  className="btn btn-secondary"
                  onClick={() => generateProfiles(numberofProfile)}
                >
                  Generate Users
                </button>
              </div>
            </div>
          </div>

          {error && <p className="error-message">{error}</p>}
        </div>
      </section>

      <section className="profiles-section">
        <div className="profiles">
          {profiles.map((value) => {
            return (
              <div key={value.id} className="cards">
                <div className="card-image-wrapper">
                  <img src={value.avatar_url} alt={value.login} />
                </div>

                <div className="card-content">
                  <h2>{value.login}</h2>
                  <p className="card-text">GitHub user profile</p>
                  <a
                    href={value.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="profile-link"
                  >
                    View Profile
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Body;