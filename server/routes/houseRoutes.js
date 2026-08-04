const express = require("express");
const router = express.Router();

const {
  addHouse,
  getHouses,
  deleteHouse,
} = require("../controllers/houseController");

router.post("/", addHouse);
router.get("/", getHouses);
router.delete("/:id", deleteHouse);

module.exports = router;