const express = require("express");
const multer = require("multer");
const { createSong, allSong } = require("../controller/song.controller");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/song", upload.single("file"), createSong);
router.get("/song", allSong);

module.exports = router;
