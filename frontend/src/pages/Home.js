import {useEffect,useState} from "react";
// import {getInternationalLiveMatches} from "../api";
import {getInternationalLiveMatches,getInternationalRecentMatches,getInternationalUpcomingMatches} from "../Services/Api";
import MatchCard from "../components/Matchcard";
import "../styles/Home.css";
function Home(){
    const [matches,setMatches]=useState([]);
    const[activeTab,setActiveTab]=useState("live");
    const[loading,setLoading]=useState(true);
    const [searchQuery, setSearchQuery] = useState("");

useEffect(()=>{
    const fetchMatches=async()=>{
        try{
            setLoading(true);
            let data=[];

            if(activeTab==="live"){
                data=await getInternationalLiveMatches();
            }else if(activeTab==="recent"){
                data=await getInternationalRecentMatches();
            }else{
                data=await getInternationalUpcomingMatches();
            }
            console.log("API DATA:",data);
            setMatches(data);
        }catch(error){
            console.log("ERROR:",error);
        }finally{
            setLoading(false);
        }
    };
    fetchMatches();
},[activeTab]);
 
    const filteredMatches=matches.filter((m)=>{
        const q=searchQuery.trim().toLowerCase();

        if(!q) return true;
        const team1=(m.team1?.teamName || m.team1?.teamSName || "").toLowerCase();
        const team2=(m.team2?.teamName || m.team2?.teamSName || "").toLowerCase();
        const series = (m.seriesName || "").toLowerCase();
        const format = (m.matchFormat || "").toLowerCase();

        return (
            team1.includes(q) || team2.includes(q) || series.includes(q) || format.includes(q)
        );
    });

    return(
        <div className="home">
            <h1>Live Cricket Matches</h1>
            <div className="match-tabs">
                <button className={activeTab === "live"?"active" : ""}
                onClick={()=>setActiveTab("live")}>
                 Live
                </button>
                <button className={activeTab === "recent" ? "active" : ""}
                onClick={()=>setActiveTab("recent")}
                >
                  Recent
                </button>
                <button className={activeTab==="upcoming" ? "active" : ""}
                onClick={()=>setActiveTab("upcoming")}
                >
                  Upcoming
                </button>
            </div>
             
             <div className="search-bar-wrapper">
                <input type="text"
                className="search-input"
                placeholder="Search by team,series, or format(e.g India,T20I)..."
                    value={searchQuery}
                    onChange={(e)=>setSearchQuery(e.target.value)}/>
                    {searchQuery && (
                        <button className="search-clear-btn"
                        onClick={()=>setSearchQuery("")}>Clear</button>
                    )}              
                 </div>
            <h2>
                International Matches
            </h2>

            {loading ?(
                <p> Loading {activeTab} matches...</p>
            ):matches.length === 0 ? (
                <p> No {activeTab} international matches found.</p>
            ): (
                <div className="matches-container">
                    {filteredMatches.map((match)=>(
                        <MatchCard key={match.id} match={match}/>
                    ))}
                </div>
            )}
        </div>
    );
}
export default Home;