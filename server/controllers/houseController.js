const House = require("../models/House");

// Add House
const addHouse = async (req, res) => {
  try {
    const { title, location, rent, owner } = req.body;

    const house = new House({
      title,
      location,
      rent,
      owner,
    });

    await house.save();

    res.status(201).json({
      message: "House Added Successfully",
      house,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Houses
const getHouses = async (req, res) => {
  try {
    const houses = await House.find();
    res.json(houses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete House
const deleteHouse = async (req, res) => {
  try {
    await House.findByIdAndDelete(req.params.id);

    res.json({
      message: "House Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addHouse,
  getHouses,
  deleteHouse,
};