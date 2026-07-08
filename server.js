const express = require("express");
const cors = require("cors");
const { AccessToken } = require("livekit-server-sdk");

const app = express();
app.use(cors());

const API_KEY = "devkey";
const API_SECRET = "secret";

app.get("/token", async (req, res) => {
  const room = req.query.room || "test-room";
  const username = req.query.username || "guest";

  const token = new AccessToken(API_KEY, API_SECRET, {
    identity: username,
  });

  token.addGrant({
    roomJoin: true,
    room,
    canPublish: true,
    canSubscribe: true,
  });

  res.json({
    token: await token.toJwt(),
  });
});

app.listen(3001, () => {
  console.log("Token server running on port 3001");
});