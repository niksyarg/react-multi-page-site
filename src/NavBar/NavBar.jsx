import { Link } from "react-router-dom";

function NavBar() {
  const navStyle = {
    display: "flex",
    gap: "15px",
    padding: "10px",
    background: "#f0f0f0",
    marginBottom: "20px",
    justifyContent: "center"
  };

  return (
    <nav style={navStyle}>
      <Link to="/">Home 🏠</Link>
      <Link to="/about">About ℹ️</Link>
      <Link to="/services">Services 🛠️</Link>
      <Link to="/contact">Contact 📞</Link>
    </nav>
  );
}

export default NavBar;