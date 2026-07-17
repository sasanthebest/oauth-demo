import { Router } from "express";
import {
  googleCallback,
  googleLogin,
  googleProfile,
} from "../controllers/auth.controller.js";

const router = Router();

router.get("/google", googleLogin);

router.get("/google/callback", googleCallback);
router.get("/google/profile", googleProfile);

export default router;
