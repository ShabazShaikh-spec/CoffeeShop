import { coffeeMenu } from "../data/coffeeData";

export default function Home() {
  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      {/* HERO SECTION */}

      <div
        style={{
          height: "500px",
          backgroundImage: "url('/coffee-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "15px",
          marginBottom: "40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            textAlign: "center",
            color: "white",
            backgroundColor: "rgba(0,0,0,0.45)",
            padding: "40px",
            borderRadius: "15px",
            maxWidth: "700px",
          }}
        >
          <h1
            style={{
              fontSize: "60px",
              fontWeight: "bold",
              marginBottom: "20px",
            }}
          >
            Freshly Brewed Coffee
          </h1>

          <p
            style={{
              fontSize: "24px",
              marginBottom: "30px",
              lineHeight: "1.6",
            }}
          >
            Enjoy premium coffee made from carefully selected beans and
            experience the perfect blend of aroma, taste and freshness.
          </p>

          <button
            style={{
              padding: "14px 30px",
              fontSize: "18px",
              fontWeight: "bold",
              backgroundColor: "#6f4e37",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Explore Menu
          </button>
        </div>
      </div>

      {/* COFFEE CARDS */}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {coffeeMenu.map((coffee) => (
          <div
            key={coffee.id}
            style={{
              width: "280px",
              border: "2px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              backgroundColor: "white",
            }}
          >
            <img
              src={coffee.image}
              alt={coffee.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "15px" }}>
              <h2>{coffee.name}</h2>

              <p>{coffee.category}</p>

              <p>
                <strong>₹{coffee.price}</strong>
              </p>

              <p>{coffee.offer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}