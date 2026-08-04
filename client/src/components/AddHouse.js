import { useState } from "react";
import axios from "axios";

function AddHouse() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [rent, setRent] = useState("");
  const [owner, setOwner] = useState("");

  const addHouse = async () => {
    try {
      await axios.post("http://localhost:5000/api/houses", {
        title,
        location,
        rent,
        owner,
      });

      alert("House Added Successfully!");

      setTitle("");
      setLocation("");
      setRent("");
      setOwner("");

      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Failed to add house");
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Post Your House</h2>

      <input
        type="text"
        placeholder="House Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Rent"
        value={rent}
        onChange={(e) => setRent(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Owner Name"
        value={owner}
        onChange={(e) => setOwner(e.target.value)}
      />
      <br /><br />

      <button onClick={addHouse}>Add House</button>
    </div>
  );
}

export default AddHouse;