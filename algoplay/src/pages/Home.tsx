import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to AlgoPlay</h1>
      <p>This is your DSA Visualizer + Practice Platform.</p>
      <div className="home-buttons">
        <Link to="/visualizer" className="btn">Go to Visualizer</Link>
        <Link to="/practice" className="btn">Go to Practice</Link>
      </div>
    </div>
  );
};

export default Home;