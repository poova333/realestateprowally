
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from './Product/Authmodel';

const Header = ({ wishlistItems = [], user = {}, setUser,isSignedIn, setIsSignedIn }) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  // const [isSignedIn, setIsSignedIn] = useState(true);
  const navigate = useNavigate();

  // Check localStorage for user on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setIsSignedIn(true);
      setUser(JSON.parse(storedUser));
    }
  }, [setUser, setIsSignedIn]);

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const handleSignOut = () => {
    setIsSignedIn(false);
    setUser(null);
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  const handleAuthSuccess = (loggedInUser) => {
    setIsSignedIn(true);
    setUser(loggedInUser);
    localStorage.setItem("currentUser", JSON.stringify(loggedInUser)); // Ensure user is saved
    closeAuthModal();
  };

  return (
    <div>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="contact-info" style={{ fontSize: "16px" }}>
          <span>
            <i className="fas fa-phone" style={{ marginRight: "7px", color: "white", fontSize: "13px" }}></i>
            +1235 2355 98
          </span>
          <span className="telemail" style={{ color: "white", fontSize: "16px" }}>
            <i className="fab fa-telegram-plane" style={{ marginRight: "8px", color: "white", fontSize: "16px" }}></i>
            youremail@email.com
          </span>
        </div>
         <span className="wish">
              Mycart
              <Link to="/wishlist" className="wishlist-btn" style={{marginBottom: "2px" }}>
                {wishlistItems.length > 0 && (
                  <span className="wishlist-count">{wishlistItems.length}</span>
                )}
                 <i
              className="fas fa-shopping-cart"
              style={{ fontSize: "13px", color: "black", cursor: "pointer" }}
            ></i>
              </Link>
               
            </span>
          

        {isSignedIn ? (
          <div className="user-menu">
          
            <div className="user-info">
              <span>{user?.name || ""}</span>
            </div>
            <button onClick={handleSignOut} className="btn-signout">
              Sign Out
            </button>
          </div>
        ) : (
          <div className="auth-links">
            
            <button onClick={() => openAuthModal("signup")} className="btn-signup">
              Sign Up
            </button>
            <button onClick={() => openAuthModal("signin")} className="btn-signin">
              Sign In
            </button>
          </div>
        )}
        {isAuthModalOpen && (
         <AuthModal
            mode={authMode}
            onClose={closeAuthModal}
            onSuccess={handleAuthSuccess}
            openAuthModal={openAuthModal} 
          />
        )}
      </div>
    </div>
  );
};

export default Header;