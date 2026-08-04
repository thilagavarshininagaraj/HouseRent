import { useEffect, useState } from "react";
import axios from "axios";
import HouseCard from "../components/HouseCard";
import AddHouse from "../components/AddHouse";

import house1 from "../images/house1.jpg";
import house2 from "../images/house2.jpg";
import house3 from "../images/house3.jpg";

function Home() {
  const [houses, setHouses] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchHouses();
  }, []);

  const fetchHouses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/houses");
      setHouses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="App">
      <h1>House Rent</h1>

      <h3>🏡 Find Your Dream Home Today!</h3>

      <p>Find your perfect home easily</p>

      <input
        type="text"
        placeholder="Search by location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button>Search</button>

      <div className="house-container">
        {houses
          .filter((house) =>
            house.location.toLowerCase().includes(search.toLowerCase())
          )
          .map((house, index) => (
            <HouseCard
              key={house._id}
              image={
                index % 3 === 0
                  ? house1
                  : index % 3 === 1
                  ? house2
                  : house3
              }
              title={house.title}
              location={house.location}
              rent={house.rent}
              owner={house.owner}
            />
          ))}
      </div>

      <AddHouse />

      <footer>
        <p>© 2026 House Rent. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Home;