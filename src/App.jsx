import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Forums from './pages/Forums';
import Blogs from './pages/Blogs';
import Tutorials from './pages/Tutorials';
import Events from './pages/Events';
import Profile from './pages/Profile';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  
  const handleLogin = () => {
    // Simulate login
    setIsLoggedIn(true);
    setCurrentUser({
      id: 1,
      username: 'hobbyist123',
      avatarUrl: '/api/placeholder/40/40',
      hobbies: ['Photography', 'Woodworking', 'Gardening']
    });
  };
  
  const handleLogout = () => {
    // Simulate logout
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar isLoggedIn={isLoggedIn} onLogin={handleLogin} onLogout={handleLogout} currentUser={currentUser} />
        
        <div className="main-content">
          <Sidebar isLoggedIn={isLoggedIn} />
          
          <div className="content-area">
            <Routes>
              <Route path="/" element={<Home isLoggedIn={isLoggedIn} currentUser={currentUser} />} />
              <Route path="/forums" element={<Forums isLoggedIn={isLoggedIn} />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/tutorials" element={<Tutorials />} />
              <Route path="/events" element={<Events />} />
              <Route path="/profile" element={<Profile user={currentUser} isLoggedIn={isLoggedIn} />} />
            </Routes>
          </div>
        </div>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;