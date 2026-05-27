import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Connecting talent with opportunity</h1>

        <p>
          We help companies find the right candidates quickly and efficiently,
          and help professionals find their next career step.
        </p>

        <Link to="/contact" className="hero-button">
          Contact us
        </Link>
      </div>
    </section>
  );
}

export default Home;