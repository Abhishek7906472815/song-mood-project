const Song = require("../model/songs.model");
const imagekit = require("../storage/imagekit");

const createSong = async (req, res) => {
  try {
    const data = req.body;
    const file = req.file;

    if (!data.title || !data.artist || !data.mood || !file) {
      return res.status(400).json({ message: "Sab fields bharo aur ek song file choose karo" });
    }

    const uploaded = await imagekit.upload({
      file: file.buffer.toString("base64"),
      fileName: file.originalname,
      folder: "/new-songs",
    });

    const song = await Song.create({
      title: data.title,
      artist: data.artist,
      mood: data.mood,
      url: uploaded.url,
    });

    res.json({ message: "Song Created", song });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Something went wrong", error: err.message });
  }
};

const allSong = async (req, res) => {
  try {
    const all = await Song.find();
    res.json({ message: "All Songs Fetched", all });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Something went wrong", error: err.message });
  }
};

module.exports = { createSong, allSong };
