const BASE_URL="http://localhost:5000/api";
export const getInternationalLiveMatches = async () => {
    const response=await fetch(`${BASE_URL}/matches/international/live`);
    if(!response.ok) {
        throw new Error("Failed to fetch matches");
    }
    const data=await response.json();
    return data;
}

export const getMatchById=async(id)=>{
    const response = await fetch(`${BASE_URL}/matches/${id}`);
    if(!response.ok){
        throw new Error("Failed to fetch match details");
    }
    return await response.json();
}

export const getMatchScorecard=async(id)=>{
    const response = await fetch(`${BASE_URL}/matches/${id}/scorecard`);
    if(!response.ok){
        throw new Error("Failed to fetch match scorecard");
    }
    return await response.json();
}

export const getInternationalRecentMatches=async ()=>{
    const response = await fetch(`${BASE_URL}/matches/international/recent`);
    if(!response.ok){
        throw new Error("Failed to fetch recent matches");
    }
    return await response.json();
}

export const getInternationalUpcomingMatches=async()=>{
    const response=await fetch(`${BASE_URL}/matches/international/upcoming`);
    if(!response.ok){
        throw new Error("Failed to fetch upcoming matches");
    }
    return await response.json();
};

export const getPlayerProfile=async(playerId)=>{
    const response=await fetch(`${BASE_URL}/player/${playerId}`);
    if(!response.ok){
        throw new Error("Failed to fetch profile");
    }
    return response.json();
};

export const getPlayerBatting = async (playerId)=>{
    const response = await fetch(`${BASE_URL}/player/${playerId}/batting`);
    if(!response.ok) throw new Error("Failed to fetch batting stats");
    return response.json();
};
export const getPlayerBowling = async (playerId)=>{
    const response = await fetch(`${BASE_URL}/player/${playerId}/bowling`);
    if(!response.ok) throw new Error("Failed to fetch batting stats");
    return response.json();
};


