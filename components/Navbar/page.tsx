import Link from "next/link";

export default function Navbar() {
  return (
    <div
      style={{
        backgroundColor: "#4b2e2e",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
      }}
    >
      <h2>☕ Coffee Shop</h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
        }}
      >
        <Link href="/" style={{ color: "white" }}>
          Home
        </Link>

        <Link href="/menu" style={{ color: "white" }}>
          Menu
        </Link>

        <Link href="/contact" style={{ color: "white" }}>
          Contact
        </Link>
      </div>
    </div>
  );
}