

//  import {  BrowserRouter as Router,Routes, Route } from "react-router-dom";
// import HomePages from "./pages/HomePages";
// import NoPages from "./pages/NoPages";
// import ProductInfo from "./pages/ProductInfo";
// import ScrollTop from "./component/ScrollTop";
// import CartPages from "./pages/CartPages";
// import AllProductPages from "./pages/AllProductPages";
// import Signup from "./pages/registration/Signup";
// import Login from "./pages/registration/Login";
// import UserDashboardpages from "./pages/UserDashboardpages";
// import AdminDashboardPages from "./pages/AdminDashboardPages";
// import AddProductpages from "./pages/admin/AddProductpages";
// import UpdateProductpages from "./pages/admin/UpdateProductpages";
// import ProtectedRouteForAdmin from "./protectedRoute/ProtectedRouteForAdmin"
// import ProtectedRouteForUser from "./protectedRoute/ProtectedRouteForUser"
// import MyState from "./context/MyState";
// import {Toaster }from "react-hot-toast"
// import CategoryPages from "./pages/CategoryPages";
// import UserDashboard from "./pages/UserDashboardpages";
// const App = () => {
//   return (
    
// <MyState>
//   <Router>
//       <ScrollTop /> 
//       <Routes>
//         <Route path="/" element={<HomePages />} />
//         <Route path="/productInfo" element={<ProductInfo />} />
//         <Route path="*" element={<NoPages />} /> {/* 404 page */}
//         <Route path="/cart" element={<CartPages />} />
//         <Route path="/AllProductPages" element={<AllProductPages/>} />
//         <Route path="/Signup" element={<Signup />} />
//         <Route path="/Login" element={<Login />} />
//         <Route path="/CategoryPages/:Categoryname" element={<CategoryPages />} />
//         <Route path="/UserDashboardpages" element={ <ProtectedRouteForUser><UserDashboardpages/></ProtectedRouteForUser>} />
//         <Route path="/adminDashboard" element={ <ProtectedRouteForAdmin ><AdminDashboard/></ProtectedRouteForAdmin >} />
//         <Route path="/AddProductpages/:id" element={ <ProtectedRouteForAdmin> <AddProductpages /> </ProtectedRouteForAdmin>} />
//         <Route path="/UpdateProductpages" element={ <ProtectedRouteForAdmin > <UpdateProductpages /> </ProtectedRouteForAdmin >} />


       
//          </Routes> 
//             <Toaster/>
//   </Router> 

         
    
//   </MyState>
//   );
// };

// export default App;


import React from "react";
import HomePages from "./pages/HomePages";
import ProductInfo from "./pages/ProductInfo";
import NoPages from "./pages/NoPages";
import AddProductpages from "./pages/admin/AddProductpages";
import UpdateProductpages from "./pages/admin/UpdateProductpages";
import CartPages from "./pages/CartPages";
import AllProductPages from "./pages/AllProductPages";
import CategoryPages from "./pages/CategoryPages";
import { Routes, Route } from "react-router-dom";
import UserDashboard from "./pages/UserDashboardpages";
import Login from "./pages/registration/Login";
import AdminDashboard from "./pages/AdminDashboardPages";
import Signup from "./pages/registration/Signup";
import ProtectedRouteForAdmin from "./protectedRoute/ProtectedRouteForAdmin"
 import ProtectedRouteForUser from "./protectedRoute/ProtectedRouteForUser"

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
       <Route path="/productInfo" element={<ProductInfo />} />
      <Route path="*" element={<NoPages />} /> {/* 404 page */}
      <Route path="/cart" element={<CartPages />} />       
     <Route path="/AllProductPages" element={<AllProductPages/>} />
      <Route path="/" element={<HomePages />} />
      {/* <Route path="/user-dashboard" element={<UserDashboard />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} /> */}
      <Route path="/user-Dashboard" element={ <ProtectedRouteForUser><UserDashboard/></ProtectedRouteForUser>} />
     <Route path="/admin-Dashboard" element={ <ProtectedRouteForAdmin ><AdminDashboard/></ProtectedRouteForAdmin>} />
       <Route path="/CategoryPages/:Categoryname" element={<CategoryPages />} />
        <Route path="/AddProductpages/:id" element={ <ProtectedRouteForAdmin> <AddProductpages /> </ProtectedRouteForAdmin>} />
         <Route path="/UpdateProductpages" element={ <ProtectedRouteForAdmin> <UpdateProductpages /> </ProtectedRouteForAdmin >} />
    </Routes>
  );
};

export default App;

