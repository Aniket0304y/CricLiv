import{
  mockLiveMatches,
  mockRecentMatches,
  mockUpcomingMatches,
  mockScorecard,
  mockPlayerBatting,
  mockPlayerBowling,
  mockPlayerProfile,
}from "../mockData.js";

const cache=new Map();
let requestQueue = Promise.resolve();
async function fetchFromCricbuzz(endpoint,ttlMs=120000){
  if(process.env.USE_MOCK ==="true"){
    if(endpoint === "/matches/v1/live") return mockLiveMatches;
    if(endpoint === "/matches/v1/recent") return mockRecentMatches;
    if(endpoint === "/matches/v1/upcoming") return mockUpcomingMatches;
    if(endpoint.endsWith("/scard")) return mockScorecard;
    if(endpoint.endsWith("/batting")) return mockPlayerBatting;
    if(endpoint.endsWith("/bowling")) return mockPlayerBowling;
    if(endpoint.startsWith("/stats/v1/player/")) return mockPlayerProfile;
  }
  const cached = cache.get(endpoint);
  if(cached && Date.now() < cached.expiry){
    return cached.data;
  }
  const runRequest=async()=>{
    const freshCached=cache.get(endpoint);
    if(freshCached && Date.now()<freshCached.expiry){
      return freshCached.data;
    }
  
  // const now=Date.now();
  // const timeSinceLast=now-lastRequestTime;
  // if(timeSinceLast<110){
  //   await new Promise((resolve)=>setTimeout(resolve,1100-timeSinceLast));
  // }
  // lastRequestTime=Date.now();
  const response=await fetch(
    `https://cricbuzz-cricket.p.rapidapi.com${endpoint}`,
    {
      headers:{
        "X-RapidAPI-Key":process.env.RAPID_API_KEY,
        "X-RapidAPI-Host":"cricbuzz-cricket.p.rapidapi.com",
      },
    }
  );

  if(!response.ok){
    const errText=await response.text();
    console.log("RAPIDAPI STATUS:",response.status, errText);
    const err=new Error(`Cricbuzz API error: ${response.status}`);
    err.status=response.status;
    err.detail=errText;
    throw err;
  }

  const data=await response.json();
  cache.set(endpoint, {data,expiry: Date.now() + ttlMs});
  await new Promise((resolve)=>setTimeout(resolve,1200));
  return data;
};
const result=requestQueue.then(runRequest);
requestQueue=result.catch(()=>{});
return result;
};


export const getInternationalLiveMatches = async (req, res) => {
  try {
    const data=await fetchFromCricbuzz("/matches/v1/live",120000);

    const internationalBlock=data.typeMatches?.find((item) => item.matchType === "International");

    const matches = [];
    internationalBlock?.seriesMatches?.forEach((series) => {
      const wrapper = series.seriesAdWrapper;
      if (wrapper && wrapper.matches) {
        wrapper.matches.forEach((m) => {
          matches.push({
            id: m.matchInfo.matchId,
            seriesName: wrapper.seriesName,
            matchDesc: m.matchInfo.matchDesc,
            matchFormat: m.matchInfo.matchFormat,
            state: m.matchInfo.state,
            status: m.matchInfo.status,
            venue: m.matchInfo.venueInfo,
            team1: m.matchInfo.team1,
            team2: m.matchInfo.team2,
            score: m.matchScore || null,
          });
        });
      }
    });

    res.json(matches);
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({ message: "Server error fetching matches",
      status: error.status || 500,
      detail: error.detail || error.message,
     });
  }
};


export const getMatchById = async (req, res) => {
  const { id } = req.params;

  try {
    const endpoints = [
      "/matches/v1/live",
      "/matches/v1/recent",
      "/matches/v1/upcoming",
    ];
    let foundMatch = null;
    for (const endpoint of endpoints) {
      let data;
      try{
        data=await fetchFromCricbuzz(endpoint,120000);
      }catch{
        continue;
      }

      data.typeMatches?.forEach((typeBlock) => {
        typeBlock.seriesMatches?.forEach((series) => {
          const wrapper = series.seriesAdWrapper;
          wrapper?.matches?.forEach((m) => {
            if(!m?.matchInfo) return;
            
            if (String(m.matchInfo.matchId) === String(id)) {
              foundMatch = {
                id: m.matchInfo.matchId,
                seriesName: wrapper.seriesName,
                matchDesc: m.matchInfo.matchDesc,
                matchFormat: m.matchInfo.matchFormat,
                state: m.matchInfo.state,
                status: m.matchInfo.status,
                venue: m.matchInfo.venueInfo,
                team1: m.matchInfo.team1,
                team2: m.matchInfo.team2,
                score: m.matchScore || null,
              };
            }
          });
        });
      });
      if (foundMatch) break;
    }
    if (!foundMatch) {
      return res.status(404).json({ message: "Match not found" });
    }

    res.json(foundMatch);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching match details" });
  }
};


export const getMatchScorecard = async (req, res) => {
  const { id } = req.params;

  try {
    const data=await fetchFromCricbuzz(`/mcenter/v1/${id}/scard`,60000);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching scorecard" });
  }
};


export const getInternationalRecentMatches = async (req, res) => {
  try {
    const response = await fetch(
      "https://cricbuzz-cricket.p.rapidapi.com/matches/v1/recent",
      {
        headers: {
          "X-RapidAPI-Key": process.env.RAPID_API_KEY,
          "X-RapidAPI-Host": "cricbuzz-cricket.p.rapidapi.com",
        },
      },
    );
    if (!response.ok) {
      return res
        .status(response.status)
        .json({ message: "Failed to fetch recent matches" });
    }
    const data = await response.json();

    const internationalBlock = data.typeMatches?.find(
      (item) => item.matchType === "International",
    );

    const matches = [];
    internationalBlock?.seriesMatches?.forEach((series) => {
      const wrapper = series.seriesAdWrapper;
      if (wrapper && wrapper.matches) {
        wrapper.matches.forEach((m) => {
          matches.push({
            id: m.matchInfo.matchId,
            seriesName: wrapper.seriesName,
            matchDesc: m.matchInfo.matchDesc,
            matchFormat: m.matchInfo.matchFormat,
            state: m.matchInfo.state,
            status: m.matchInfo.status,
            venue: m.matchInfo.venueInfo,
            team1: m.matchInfo.team1,
            team2: m.matchInfo.team2,
            score: m.matchScore || null,
          });
        });
      }
    });
    res.json(matches);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching recent matches" });
  }
};

export const getInternationalUpcomingMatches = async (req, res) => {
  try {
    // const response = await fetch(
    //   "https://cricbuzz-cricket.p.rapidapi.com/matches/v1/upcoming",
    //   {
    //     headers: {
    //       "X-RapidApi-Key": process.env.RAPID_API_KEY,
    //       "X-RapidAPI-Host": "cricbuzz-cricket.p.rapidapi.com",
    //     },
    //   },
    // );
    // if (!response.ok) {
    //   return res
    //     .status(response.status)
    //     .json({ message: "Failed to fetch upcoming matches" });
    // }

    const data = await fetchFromCricbuzz("/matches/v1/recent",120000);

    const internationalBlock = data.typeMatches?.find(
      (item) => item.matchType === "International",
    );
    const matches = [];
    internationalBlock?.seriesMatches?.forEach((series) => {
      const wrapper = series.seriesAdWrapper;
      if (wrapper && wrapper.matches) {
        wrapper.matches.forEach((m) => {
          matches.push({
            id: m.matchInfo.matchId,
            seriesName: wrapper.seriesName,
            matchDesc: m.matchInfo.matchDesc,
            matchFormat:m.matchInfo.matchFormat,
            statue: m.matchInfo.state,
            status: m.matchInfo.status,
            venue: m.matchInfo.venueInfo,
            team1: m.matchInfo.team1,
            team2: m.matchInfo.team2,
            score: m.matchScore || null,
          });
        });
      }
    });

    res.json(matches);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching upcoming matches" });
  }
};



export const getPlayerBatting = async(req,res) =>{
  try {
    const data=await fetchFromCricbuzz(
      `/stats/v1/player/${req.params.playerId}/batting`, 600000
    );
    res.json(data);
  }catch(error){
    res.status(error.status || 500).json({message: "Error fetching batting stats"});
  }
};

export const getPlayerBowling =async (req,res)=>{
  try{
    const data=await fetchFromCricbuzz(
      `/stats/v1/player/${req.params.playerId}/bowling`, 600000
    );
    res.json(data);
  }catch(error){
    res.status(error.status || 500).json({message:"Error fetching bowling stats"});
  }
};

export const getPlayerProfile=async (req,res)=>{
  const {playerId} = req.params;

  try{
    const data = await  fetchFromCricbuzz(
      `/stats/v1/player/${playerId}`,
      60000
    );
    res.json(data);
  }catch(error){
    console.error(error);
    res.status(error.status || 500).json({message: "Server error fetching player profile"});
  }
};