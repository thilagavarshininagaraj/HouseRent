import { useEffect, useState } from "react";
import axios from "axios";
import HouseCard from "../components/HouseCard";
import AddHouse from "../components/AddHouse";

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
          .map((house) => (
            <HouseCard
              key={house._id}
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