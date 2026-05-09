


import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { useState } from "react";

import Navbar from "./Component/Navbar";
import Wrapper from "./Wrapper";
import Hero from "./Component/Hero";
import Ourservice from "./Component/Ourservice";
import Yourhouse from "./Component/Yourhouse";
import Ourproperty from "./Component/Ourproperty";
import Ouragency from "./Component/Ouragency";
import Ourwork from "./Component/Ourwork";
import Prize from "./Component/Prize";
import AgentsSlider from "./Component/AgentSlider";
import Blog from "./Component/Blog";
import TestimonialSlider from "./Component/TestimonialSlider";
import Contactform from "./Component/Contactform";
import Footer from "./Footer";

import AuthModal from "./Component/Product/Authmodel";
import PropertyView from "./Component/Product/Propertyview";
import Wishlist from "./Component/Product/Wishlist";
import PaymentForm from "./Component/Product/Paymentform";
import TopInvestmentProperties from "./Component/Product/Blogpost";

import Page1 from "./Component/page/page1";
import Page2 from "./Component/page/page2";
import Page3 from "./Component/page/page3";
import Page4 from "./Component/page/page4";
import Page5 from "./Component/page/page5";
import Page6 from "./Component/page/page6";
import Page7 from "./Component/page/page7";
import HomePagedetail from "./Component/Product/Homepagedetail";
import CheckoutAuth from "./Component/Product/CheckoutAuth";

function App() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [user, setUser] = useState(null);

 
  const addToWishlist = (property) => {
  const finalId = property.id || property._id || `${Date.now()}-${Math.random()}`;
  const updatedProperty = { ...property, id: finalId };

  if (wishlistItems.find((item) => item.id === updatedProperty.id)) {
    alert("Property already in wishlist!");
    return;
  }

  setWishlistItems([...wishlistItems, updatedProperty]);
  alert("Property added to wishlist!");
};


  const removeFromWishlist = (propertyId) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== propertyId));
  };

  return (
    <BrowserRouter>
      
  <Navbar/>
      <Routes>
        <Route
          path="/"
          element={
            <>
            
              <Wrapper
                wishlistItems={wishlistItems}
                isSignedIn={isSignedIn}
                setIsSignedIn={setIsSignedIn}
                user={user}
                setUser={setUser}
              />
              <Ourservice />
              <Ourproperty
                wishlistItems={wishlistItems}
                addToWishlist={addToWishlist}
                isSignedIn={isSignedIn}
                setIsSignedIn={setIsSignedIn}
                user={user}
                setUser={setUser}
              />
              <Yourhouse />
              <Ouragency />
              <Ourwork />
              <Prize />
              <AgentsSlider />
              <Blog />
              <TestimonialSlider />
              <Contactform />
              <Footer />
            </>
          }
        />

        <Route path="/hero" element={<Hero />} />
        <Route path="/page1" element={<Page1 />} />
        <Route path="/page2" element={<Page2 />} />
        <Route path="/page3" element={<Page3 />} />
        <Route path="/page4" element={<Page4 />} />
        <Route path="/page5" element={<Page5 />} />
        <Route path="/page6" element={<Page6 />} />
        <Route path="/page7" element={<Page7 />} />

        <Route path="/prize" element={<Prize />} />
        <Route path="/agentslider" element={<><AgentsSlider /><Footer /></>} />
        <Route path="/blog" element={<><Blog /><Footer /></>} />
        <Route path="/testimonial" element={<TestimonialSlider />} />
        <Route path="/contactform" element={<><Contactform /><Footer /></>} />
 <Route path="/homepagedetail" element={<><HomePagedetail /><Footer /></>} />

        {/* Product Routes */}
        <Route path="/authmodal" element={<AuthModal />} />
        <Route
          path="/propertyview/:id"
          element={
            <PropertyView
              wishlistItems={wishlistItems}
              addToWishlist={addToWishlist}
              isSignedIn={isSignedIn}
              setIsSignedIn={setIsSignedIn}
              user={user}
              setUser={setUser}
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlistItems={wishlistItems}
              removeFromWishlist={removeFromWishlist}
              isSignedIn={isSignedIn}
            />
          }
        />
        <Route path="/payment" element={<PaymentForm />} />
        <Route path="/blogpost" element={<TopInvestmentProperties />} />
        <Route path="/checkout-auth" element={<CheckoutAuth />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

