const express = require("express");
const router = express.Router();
const {
  getCurrentUsers,
  getDefaultFile,
  createUsers,
  queryVans,
} = require("../controller/authController");

const user = {
  email: "johnonyumaudu@gmail.com",
  password: "Onyuma@2019",
};


router.get("/read", getCurrentUsers);
router.get("/auth", getDefaultFile);
router.post("/create", createUsers);
router.get("/user", (req, res) => {
  res.json(user);
});
router.get("/vans", queryVans);

module.exports = router;
