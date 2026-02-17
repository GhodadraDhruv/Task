import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Contact from './pages/Contact';

// A simple Mock Auth check
const isAuthenticated = true; 

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
        {/* Navigation remains constant */}
        <Navbar />

        {/* Dynamic Page Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Protected Dashboard Route */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* 404 Catch-all */}
            <Route path="*" element={<div className="p-20 text-center text-2xl font-bold">404: Page Not Found</div>} />
          </Routes>
        </main>

        {/* Footer remains constant */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;