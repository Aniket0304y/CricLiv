import {Link} from "react-router-dom";
import "../styles/Matchcard.css";
function MatchCard({match}){

    return (
        <Link 
            to={`/match/${match.id}`}
            className="match-card"
            >
                <h4>{match.seriesName}</h4>
                <p>{match.matchDesc} </p>   
                <p>{match.matchFormat}</p>
                <p>{match.status}</p>
            </Link>
    );
}
export default MatchCard;