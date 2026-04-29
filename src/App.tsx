import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { CountriesPage } from "./app/components/pages/CountriesPage";
import { RegionsPage } from "./app/components/pages/RegionsPage";
import { BookingsPage } from "./app/components/pages/BookingsPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/countries">Countries</Link> | <Link to="/bookings">Bookings</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1>Welcome to fox-web</h1>} />
        <Route path="/countries" element={<CountriesPage />} />
        <Route path="/bookings" element={<BookingsPage />} />
        <Route path="/countries/:code/regions" element={<RegionsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;