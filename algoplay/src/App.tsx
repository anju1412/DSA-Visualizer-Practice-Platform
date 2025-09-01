import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <main className="p-4">
        <Outlet />  {/* This is where Home, Visualizer, Practice, etc. will render */}
      </main>
    </div>
  );
}

export default App;

