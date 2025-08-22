// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// function Home() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const storedUser = localStorage.getItem("user");

//     if (!token || !storedUser) {
//       navigate("/"); // if not logged in → redirect to login
//     } else {
//       setUser(JSON.parse(storedUser));
//     }
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/");
//   };

//   return (
//     <div>
//       <h1>📚 Welcome to ReadBook</h1>
//       {/* {user && <h2>Hello, {user.name}</h2>} */}
//       <p>This is your homepage/dashboard.</p>

//       <button onClick={handleLogout}>Logout</button>
//     </div>
//   );
// }

// export default Home;

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AllBooks from "../components/AllBooks";
import SearchBook from "../components/SearchBook";
// import BookCard from "../components/BookCard";

function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <AllBooks />
        {/* <BookCard /> */}
        <SearchBook />
      </div>
      <Footer />
    </div>
  );
}

export default Home;
