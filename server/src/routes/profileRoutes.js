import express from "express";
import {
  createEmpProfile,
  deleteProfile,
  getProfile,
  updateProfile,
} from "../controllers/profileController.js";

import { authMiddleware, requireRole } from "../middleware/authmiddleware.js";
import uploadLogo from "../middleware/uploadLogo.js";

const router = express.Router();

router.get("/", authMiddleware, requireRole("employer"), getProfile);

router.post(
  "/",
  authMiddleware,
  requireRole("employer"),
  uploadLogo.single("companyLogo"),
  createEmpProfile,
);

router.patch(
  "/:id",
  authMiddleware,
  requireRole("employer"),
  uploadLogo.single("companyLogo"),
  updateProfile,
);

// Delete employer profile
router.delete("/:id", authMiddleware, requireRole("employer"), deleteProfile);

export default router;
