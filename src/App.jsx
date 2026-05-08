import "./App.css";
import logo from "./logo.svg";


function App() {
  return (
    <div className="page">

      <header className='header'>
        <img src={logo} alt="RecruitSeam" />

        <nav className="nav">
          <a href='#'>Home</a>
          <a href='#'>About us</a>
          <a href='#'>Services</a>
          <a href='#'>Contact us</a>
        </nav>
      </header>
  <section className="hero">
    <div className="hero-content">
      <h1>Connecting talent with opportunity</h1>

      <p>
        We help companies find the right candidates quickly and efficiently,
        and help professionals find their next career step.
      </p>

      <button>Contact us</button>
    </div>
  </section>
      </div>
  );
}

export default App;