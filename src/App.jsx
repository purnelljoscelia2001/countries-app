import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home/Home';
import Guestbook from './pages/Guestbook/Guestbook';


function App() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Where in the world?</Link>
          </li>
          <li>
            <Link to="/guestbook">Guestbook</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guestbook" element={<Guestbook />} />
      </Routes>
    </div>
  );
}

export default App;

