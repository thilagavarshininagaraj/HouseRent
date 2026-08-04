function HouseCard({ image, title, location, rent, owner }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "15px",
        borderRadius: "10px",
        width: "280px",
        backgroundColor: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      {image && (
        <img
          src={image}
          alt={title}
          style={{
            width: "250px",
            height: "170px",
            borderRadius: "10px",
          }}
        />
      )}

      <h3>{title}</h3>

      <p>📍 Location: {location}</p>

      <p>💰 Rent: ₹{rent} / month</p>

      <p>👤 Owner: {owner}</p>

      <button style={{ marginRight: "10px" }}>
        Contact Owner
      </button>

      <button>
        View Details
      </button>
    </div>
  );
}

export default HouseCard;