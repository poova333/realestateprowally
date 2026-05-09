import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar(){

       const [scrolled, setScrolled] = useState(false);
    
 useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
      
    };


    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
 




return(


<>
 <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="logo">StayHome</div>

        <div className="menu-toggle" >
          <i className="fa-solid fa-bars"></i>
        </div>
          

        <div className="nav-links" >
            <li><NavLink to="/">Home</NavLink></li>
    <li><NavLink  to="/page1" >Services</NavLink></li>
    <li><NavLink to="/page2">Listing</NavLink></li>
    <li><NavLink to="/page3">About</NavLink></li>
    <li><NavLink to="/page4">How it works</NavLink></li>
    <li><NavLink to="/page5">Agent</NavLink></li>
    <li><NavLink to="/page6">Blog</NavLink></li>
    <li><NavLink to="/page7">Contact</NavLink></li>
  
        </div>
      </header>




</>
)


}
export default Navbar;