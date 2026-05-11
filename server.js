
const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors());

const PUBLICATIONS_DIR = path.join(__dirname, "publications");

app.get("/publications/:id/manifest.json", (req, res) => {
  const filePath = path.join(PUBLICATIONS_DIR, req.params.id, "manifest.json");
  res.sendFile(filePath);
});

app.use(
  "/publications",
  express.static(PUBLICATIONS_DIR, {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith(".mp3")) {
        res.setHeader("Content-Type", "audio/mpeg");
        res.setHeader("Accept-Ranges", "bytes");
      }
      if (filePath.endsWith(".html")) {
        res.setHeader("Content-Type", "application/xhtml+xml");
      }
    },
  })
);

app.get("/", (req, res) => {
  res.json({ status: "Readium Express server running" });
});

app.listen(4001, () => {
  console.log("Server running on http://localhost:4001");
});
