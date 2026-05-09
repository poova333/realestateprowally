import Header from "./Component/Header";
import Hero from "./Component/Hero";


function Wrapper({wishlistItems,isSignedIn,setIsSignedIn,user,setUser}){



return(


<div className="main-wrapper">

<Header  wishlistItems={wishlistItems}
        isSignedIn={isSignedIn}
        setIsSignedIn={setIsSignedIn}
        user={user}
        setUser={setUser} />
 <Hero/>

</div>






)

}
export default Wrapper;