import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getPlayerProfile,
  getPlayerBatting,
  getPlayerBowling,
} from "../Services/Api";
import "../styles/PlayerProfile.css";
function PlayerProfile() {
  const { playerId } = useParams();
  const navigate = useNavigate();
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [batting, setBatting] = useState(null);
  const [bowling, setBowling] = useState(null);

  useEffect(() => {
    const fetchPlayer = async () => {
      try {
        setLoading(true);
        const data = await getPlayerProfile(playerId);
        setPlayer(data);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        const batData = await getPlayerBatting(playerId).catch(() => null);
        setBatting(batData);

        await new Promise((resolve) => setTimeout(resolve, 1200));
        const bowlData = await getPlayerBowling(playerId).catch(() => null);
        setBowling(bowlData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPlayer();
  }, [playerId]);

  if (loading) {
    return (
      <div className="player-page">
        <p className="player-state">Loading player profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="player-page">
        <p className="player-state">Error:{error}</p>
      </div>
    );
  }

  if (!player) {
    return (
      <div className="player-page">
        <p className="player-state">Player not found.</p>
      </div>
    );
  }

  const initials = player.name
    ? player.name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "?";

  return (
    <div className="player-page">
      <div className="player-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          Back
        </button>
        <div className="player-hero">
          {player.image ? (
            <img
              src={player.image}
              alt={player.name}
              className="player-avatar"
            />
          ) : (
            <div className="player-avatar-fallback">{initials}</div>
          )}

          <div>
            <h1 className="player-name">{player.name}</h1>
            <div className="player-meta">
              {player.intlTeam && (
                <span className="player-badge team">{player.intlTeam}</span>
              )}
              {player.role && (
                <span className="player-badge">{player.role}</span>
              )}
            </div>
          </div>
        </div>

        <div className="player-stats-grid">
          <div className="stat-card">
            <span className="stat-label"> Batting Style</span>
            <span className="stat-value">{player.bat || "N/A"}</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Born</span>
            <span className="stat-value">
              {player.DoB || player.dob || "N/A"}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Birthplace</span>
            <span className="stat-value">{player.birthPlace || "N/A"}</span>
          </div>
        </div>
        {batting?.values?.length > 0 && (
          <div className="player-bio-card" style={{ marginTop: "16px" }}>
            <h2>Batting Career Summary</h2>
            <div className="stats-table-wrapper">
            <table className="player-stats-table">
              <thead>
                <tr>
                  {batting.headers.map((h, i) => (
                    <th key={i}>{h === "ROWHEADER" ? "Stat" : h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {batting.values.map((row, i) => (
                  <tr key={i}>
                    {row.values.map((val, j) => (
                      <td key={j}>{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        )}

        {bowling?.values?.length > 0 && (
          <div className="player-bio-card" style={{ marginTop: "16px" }}>
            <h2>Bowling Career Summary</h2>
            <div className="stats-table-wrapper">
            <table className="player-stats-table">
              <thead>
                <tr>
                  {bowling.headers.map((h, i) => (
                    <th key={i}>{h === "ROWHEADER" ? "Stat" : h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bowling.values.map((row, i) => (
                  <tr key={i}>
                    {row.values.map((val, j) => (
                      <td key={j}>{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        )}

        {player.bio && (
          <div className="player-bio-card">
            <h2>Profile & Career Bio</h2>
            <div
              className="player-bio-content"
              dangerouslySetInnerHTML={{ __html: player.bio }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
export default PlayerProfile;
