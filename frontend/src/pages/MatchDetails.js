import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMatchById, getMatchScorecard } from "../Services/Api";
import "../styles/MatchDetails.css";

function MatchDetails() {
  const { id } = useParams();
  const [match, setMatch] = useState(null);
  const [scorecard, setScorecard] = useState([]);
  const [activeInnings, setActiveInnings] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchMatch = async () => {
      try {
        setLoading(true);
        const data = await getMatchById(id);
        if (!isMounted) return;
        setMatch(data);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        // Fetch scorecard separately to avoid triggering RapidAPI's 429 rate limit
        const scorecardData = await getMatchScorecard(id).catch(() => null);
        if (!isMounted) return;
        setScorecard(
          scorecardData?.scoreCard || scorecardData?.scorecard || [],
        );
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchMatch();
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) return <p>Loading match summary...</p>;
  if (error) return <p>Error:{error}</p>;
  if (!match) return <p>No match found</p>;

  const t1Inngs1 = match.score?.team1Score?.inngs1;
  const t1Inngs2 = match.score?.team2Score?.inngs2;
  const t2Inngs1=match.score?.team2Score?.inngs1;
  const t2Inngs2=match.score?.team2Score?.inngs2;

  const formatTeamScore=(inn1,inn2)=>{
    if(!inn1 && !inn2) return "Yet to bat";
    const first = inn1? `${inn1.runs}/${inn1.wickets ?? 0} (${inn1.overs}ov)`:"";
  
  const second = inn2? `${inn2.runs}/${inn2.wickets ?? 0} (${inn2.overs} ov)`: "";

  return [first, second].filter(Boolean).join(" & ");};

  const currentInnings = scorecard[activeInnings];
  const battersRaw =
    currentInnings?.batTeamDetails?.batsmenData ||
    currentInnings?.batsman ||
    [];
  const batters = Array.isArray(battersRaw)
    ? battersRaw
    : Object.values(battersRaw);

  const bowlersRaw =
    currentInnings?.bowlTeamDetails?.bowlersData ||
    currentInnings?.bowler ||
    [];
  const bowlers = Array.isArray(bowlersRaw)
    ? bowlersRaw
    : Object.values(bowlersRaw);

 
  const extras = currentInnings?.extrasData || currentInnings?.extras || null;

  const scoreDetails = currentInnings?.scoreDetails || {
    runs: currentInnings?.score,
    wickets: currentInnings?.wickets,
    overs: currentInnings?.overs,
    runRate: currentInnings?.runrate,
  };

  const wicketsRaw = currentInnings?.fow?.fow || currentInnings?.wicketsData || [];

  const wickets = Array.isArray(wicketsRaw)
    ? wicketsRaw
    : Object.values(wicketsRaw);

  const partnershipsRaw = currentInnings?.partnership?.partnership || [];

  const partnerships = Array.isArray(partnershipsRaw)
    ? partnershipsRaw
    : Object.values(partnershipsRaw);

  return (
    <div className="match-details">
      <Link to="/">Back to Matches</Link>
      <p>
        {match.seriesName} - {match.matchDesc}({match.matchFormat})
      </p>
      <h2>
        {match.team1?.teamName} vs {match.team2?.teamName}
      </h2>
      <p>
        <strong>Status:</strong> {match.status} ({match.state})
      </p>
      {match.venue && (
        <p>
          <strong>Venue:</strong> {match.venue.ground}, ({match.venue.city})
        </p>
      )}
      <div className="score-summary">
        <div>
          <h3>{match.team1?.teamName}</h3>

          <p>{formatTeamScore(t1Inngs1, t1Inngs2)}</p>
        </div>
        <div>
          <h3>{match.team2?.teamName}</h3>
         
          <p>{formatTeamScore(t2Inngs1, t2Inngs2)}</p>
        </div>
      </div>

      {scorecard.length > 0 ? (
        <div className="scorecard-section">
          <div className="innings-tabs">
            {scorecard.map((inn, idx) => (
              <button
                key={idx}
                className={activeInnings === idx ? "active" : ""}
                onClick={() => setActiveInnings(idx)}
              >
                {inn.batTeamDetails?.batteamName ||
                  inn.batTeamName ||
                  `Innings ${idx + 1}`}
              </button>
            ))}
          </div>

          <h3>Batting</h3>
          <table className="score-table">
            <thead>
              <tr>
                <th>Batter</th>
                <th>Dismissal</th>
                <th>R</th>
                <th>B</th>
                <th>4s</th>
                <th>6s</th>
                <th>SR</th>
              </tr>
            </thead>
            <tbody>
              {batters.map((b, i) => {
                
                const playerId = b.batId || b.id;
                return (
                  <tr key={playerId || i}>
                    <td>
                     
                      {playerId ? (
                        <Link
                          to={`/player/${playerId}`}
                          className="player-link"
                        >
                          {b.batName || b.name}
                        </Link>
                      ) : (
                        b.batName || b.name
                      )}
                    </td>
                    <td>{b.outDesc || b.outdec || "not out"}</td>
                    <td>{b.runs ?? 0}</td>
                    <td>{b.balls ?? 0}</td>
                    <td>{b.fours ?? 0}</td>
                    <td>{b.sixes ?? 0}</td>
                    <td>{b.strkrate ?? b.strikeRate ?? b.strkRate ?? "-"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {(extras || scoreDetails?.runs!==undefined) && (
            <div className="scorecard-summary-row">
              {extras && (
                <p>
                  <strong>Extras:</strong> {extras.total ?? 0} (b{" "}
                  {extras.byes ?? 0}, lb {extras.legByes ?? 0}, w{" "}
                  {extras.wides ?? 0}, nb {extras.noBalls ?? extras.noballs ?? 0}, p{" "}
                  {extras.penalty ?? 0})
                </p>
              )}
              {scoreDetails?.runs!==undefined && (
                <p>
                  <strong>Total:</strong> {scoreDetails.runs}/
                  {scoreDetails.wickets ?? 0} ({scoreDetails.overs} ov, RR:{" "}
                  {scoreDetails.runRate ?? "-"})
                </p>
              )}
            </div>
          )}

          <h3>Bowling</h3>
          <table className="score-table">
            <thead>
              <tr>
                <th>Bowler</th>
                <th>O</th>
                <th>M</th>
                <th>R</th>
                <th>W</th>
                <th>ECON</th>
              </tr>
            </thead>
            <tbody>
              {bowlers.map((bw, i) => {
               
                const playerId = bw.bowlerId || bw.id;
                return (
                  <tr key={playerId || i}>
                    <td>
                      {playerId ? (
                        <Link
                          to={`/player/${playerId}`}
                          className="player-link"
                        >
                          {bw.bowlName || bw.name}
                        </Link>
                      ) : (
                        bw.bowlName || bw.name
                      )}
                    </td>
                    <td>{bw.overs ?? 0}</td>
                    <td>{bw.maidens ?? 0}</td>
                    <td>{bw.runs ?? 0}</td>
                    <td>{bw.wickets ?? 0}</td>
                    <td>{bw.economy ?? "-"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          
          {wickets.length > 0 && (
            <div className="fow-section">
              <h3>Fall of Wickets</h3>
              <p className="fow-list">
               {wickets.map((w,i)=>(
                <span key ={w.batsmanid || w.wktId || i} className="fow-item">
                  {w.wktRuns ?? w.runs}-{w.wktNbr ?? i+1}(
                    {w.batsmanname || w.batName}, {w.wktOver ?? w.overnbr}ov
                  )
                  {i<wickets.length-1?", ":""}
                </span>
               ))}
              </p>
            </div>
          )}

          {partnerships.length > 0 && (
            <div className="partnerships-section">
              <h3>Partnerships</h3>
              <table className="score-table">
                <thead>
                  <tr>
                    <th>Wicket</th>
                    <th>Batters</th>
                    <th>Runs</th>
                    <th>Balls</th>
                  </tr>
                </thead>
                <tbody>
                  {partnerships.map((p, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>
                        {p.bat1Name || p.bat1name} ({p.bat1Runs ?? p.bat1runs ?? 0}) & {" "}{p.bat2Name || p.bat2name} ({p.bat2Runs ?? p.bat2runs ?? 0}
                        )
                      </td>
                      <td>{p.totalRuns ?? p.totalruns?? 0}</td>
                      <td>{p.totalBalls ?? p.totalballs?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <p>Detailed scorecard not available yet.</p>
      )}
    </div>
  );
}

export default MatchDetails;
