import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [topThree, setTopThree] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/1.0/leaderboard"
      );

      const data = await response.json();

      if (data.success) {
        setLeaderboard(data.leaderboard);
        setTopThree(data.topThree);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h3 style={{ textAlign: "center", marginTop: "40px", color: "#6366f1" }}>Loading Leaderboard...</h3>;

  const first = topThree[0];
  const second = topThree[1];
  const third = topThree[2];

  return (
    <div className="leaderboard-container">
      <h1>Leaderboard</h1>

      {/* Top 3 */}
      <div className="podium">
        {/* Rank 2 */}
        <div className="podium-card second">
          <h2>#2</h2>
          <div className="avatar"></div>
          <h3>{second?.name || "Pending"}</h3>
          <p>{second ? `${second.marks}` : "-"}</p>
        </div>

        {/* Rank 1 */}
        <div className="podium-card first">
          <h2>👑 #1</h2>
          <div className="avatar"></div>
          <h3>{first?.name || "Pending"}</h3>
          <p>{first ? `${first.marks}` : "-"}</p>
        </div>

        {/* Rank 3 */}
        <div className="podium-card third">
          <h2>#3</h2>
          <div className="avatar"></div>
          <h3>{third?.name || "Pending"}</h3>
          <p>{third ? `${third.marks}` : "-"}</p>
        </div>
      </div>

      {/* Remaining Users */}
      <div className="leaderboard-list">
        {leaderboard.slice(3).map((user) => (
          <div className="leaderboard-row" key={user.id}>
            <span>#{user.rank_position}</span>

            <span>{user.name}</span>

            <strong>{user.marks}</strong>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "30px", width: "100%" }}>
        <button className="btn-secondary" onClick={() => navigate("/home")}>
          Back to Home
        </button>
      </div>
    </div>
  );
}