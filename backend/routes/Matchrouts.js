import express from "express";
import { getInternationalLiveMatches,getMatchById,getMatchScorecard,getInternationalRecentMatches,getInternationalUpcomingMatches,getPlayerProfile ,getPlayerBatting,getPlayerBowling} from "../Controllers/Matchcontroller.js";

const router = express.Router();

router.get("/matches/international/live", getInternationalLiveMatches);
router.get("/matches/international/recent", getInternationalRecentMatches);
router.get("/matches/international/upcoming",getInternationalUpcomingMatches);
router.get("/player/:playerId", getPlayerProfile);
router.get("/matches/:id", getMatchById);
router.get("/matches/:id/scorecard", getMatchScorecard);
router.get("/player/:playerId/batting",getPlayerBatting);
router.get("/player/:playerId/bowling", getPlayerBowling);
router.get("/player/:playerId",getPlayerProfile);

export default router;