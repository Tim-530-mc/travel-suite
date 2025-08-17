const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("dist"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/dist/index.html");
});

app.post("/api/flights/search", (req, res) => {
  res.json([{
    airline: "Demo Airline",
    origin: req.body.origin,
    destination: req.body.destination,
    cabin: "Economy",
    durationH: 8,
    total: 350
  }]);
});

app.post("/api/hotels/search", (req, res) => {
  res.json([{
    name: "Demo Hotel",
    stars: 4,
    board: "Breakfast",
    roomType: "Double",
    total: 120
  }]);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
