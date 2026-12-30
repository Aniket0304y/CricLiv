export const mockLiveMatches = {
  typeMatches: [
    {
      matchType: "International",
      seriesMatches: [
        {
          seriesAdWrapper: {
            seriesName: "India vs Australia Test Series",
            matches: [
              {
                matchInfo: {
                  matchId: 10001,
                  matchDesc: "1st Test",
                  matchFormat: "Test",
                  state: "In progress",
                  statues: "India lead by 42 runs",
                  venueInfo: { ground: "MCG", city: "Melbourne" },
                  team1: { teamName: "India" },
                  team2: { teamName: "Australia" },
                },
                matchScore: {
                  team1Score: {
                    inngs1: { runs: 285, wickets: 6, overs: 82.4 },
                  },
                  team2Score: {
                    inngs1: { runs: 243, wickets: 10, overs: 74.2 },
                  },
                },
              },
            ],
          },
        },
      ],
    },
  ],
};

export const mockRecentMatches = {
  typeMatches: [
    {
      matchType: "International",
      seriesMatches: [
        {
          seriesAdWrapper: {
            seriesName: "Engiland vs South Africa ODI",
            matches: [
              {
                matchInfo: {
                  matchId: 10002,
                  matchDesc: "2nd ODI",
                  matchFormat: "ODI",
                  state: "Complete",
                  status: "England,won by 4 wickets",
                  venueInfo: { ground: "Lord's", city: "London" },
                  team1: { teamName: "South Africa" },
                  team2: { teamName: "England" },
                },
                matchScore: {
                  team1Score: {
                    inngs1: { runs: 260, wickets: 9, overs: 50.0 },
                  },
                  team2Score: {
                    inngs1: { runs: 264, wickets: 6, overs: 48.2 },
                  },
                },
              },
            ],
          },
        },
      ],
    },
  ],
};

export const mockUpcomingMatches = {
    typeMatches:[
        {
            matchType: "International",
            seriesMatches:[
                {
                    seriesAdWrapper:{
                        seriesName:"New Zealand vs Pakistan T20I",
                        matches: [
                            {
                                macthInfo: {
                                    matchId:10003,
                                    macthDesc:"1st T20I",
                                    matchFormat: "T20",
                                    state: "Preview",
                                    statues:"Match starts at 7:00 PM",
                                    venueInfo: {ground: "Eden Park" , city:"Auckland"},
                                    team1: {teamName: "New Zealand"},
                                    team2: {
                                        teamName:"Pakistan"
                                    },
                                },
                                matchScore: null,
                            },
                        ],
                    },
                },
            ],
        },
    ],
};

export const mockScorecard= {
    scoreCard: [
        {
            batTeamDetails: {
                batTeamName: "India",
                batsmenData:{
                    bat1: {
                        batId:1413,
                        batName: "Virat Kohli",
                        outDesc: "batting",
                        runs: 78,
                        balls: 112,
                        fours: 8,
                        sizes:0,
                        strkrate:"69.64",
                    },
                    bat2:{
                        batId:576,
                        batName:"Rohit Sharma",
                        outDesc:"c Carey b Starc",
                        runs: 171,
                        balls:138,
                        fours:14,
                        sixes:10,
                        strkrate:123.91,
                    },
                },
            },
            bowlTeamDetails: {
                bowlTeamName: "Australia",
                bowlersData: {
                    bowl1: {
                        bowlerId:7710,
                        bowlName: "Mitchell Starc",
                        overs: "18.4",
                        maidens: 3,
                        runs: 64,
                        wickets: 2,
                        economy: "3.83",
                    },
                },
            },
            extrasData: { total:12,byes:2,legByes:4,wides:3,noBalls:3,penalty:0},
            scoreDetails:{runs:285,wickets:6,overs:"82.4",runRate:"3.45"},
            wicketsData:{
                wkt1:{wktRuns:62,wktNbr:1,batName:"Rohit Sharma" , wktOver:"17.2"},
            },
            partnershipsData:{
                p1:{bat1Name:"Rohit Sharma", bat1Runs:45,bat2Name: "Virat Kohli" , bat2Runs:15,totalRuns: 62, totalBalls:104},
            },
        },
    ],
};

export const mockPlayerProfile={
    id:"Virat Kohli",
    intlTeam:"India",
    role:"Batsman",
    bat:"Right Handed Bat",
    bowl:"Right-arm medium",
    DoB: "November 05,1988",
    birthPlace:"Delhi",
    Height: "5 ft 9 in",
    image:"",
    bio: "Virat Kohli is an Indian international Cricketer and former captain of the Indian National team.",
};

export const mockPlayerBatting = {
  headers:["ROWHEADER","Test","ODI","T20","IPL"],
  values:[{
    values:["Matches","123","295","125","252"]
  },
{values: ["Innings","210","283","117","244"]},
{values: ["Runs","9230","13906","4188","8004"]},
{values: ["Average","46.85","58.18","48.69","38.67"]},
{values: ["SR","55.57","93.54","137.54","131.97"]},
{values: ["100s","30","50","1","8"]},
{values: ["50s","31","72","38","55"]},
],
};

export const mockPlayerBowling={
  headers:["ROWHEADER","Test","ODI","T20","IPL"],
  values: [
    {values : ["Matches","123","295","125","252"]},
    {values : ["Wickets","0","5","4","2542"]},
    {values : ["Econ","2.89","5.67","8.34","8.80"]},
    {values : ["Avg","-","138.60","51.00","92.00"]},
  ],
};