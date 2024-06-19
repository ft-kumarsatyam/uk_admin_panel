import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

import Index from "./jsx";
import { adminloginApi } from "./services/AuthService";
import { jwtDecode } from "jwt-decode";

import "./css/style.css";
import Error404 from "./jsx/pages/Error404";
import { useCheckRoute } from "./utils/invalidRoute";
import BookingDetails from "./venueManager/BookingDetails";
import PrivateRoute from "./jsx/components/PrivateRoute/PrivateRoute";

// Lazy-loaded components
const SignUp = lazy(() => import("./jsx/pages/Registration"));
const ForgotPassword = lazy(() => import("./jsx/pages/ForgotPassword"));
const Login = lazy(() =>
  new Promise((resolve) => {
    setTimeout(() => resolve(import("./jsx/pages/Login")), 500);
  })
);

function withRouter(Component) {
  return function ComponentWithRouterProp(props) {
    const location = useLocation();
    const navigate = useNavigate();
    const params = useParams();
    return <Component {...props} router={{ location, navigate, params }} />;
  };
}

function App() {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(window.location.search);
  const Usertoken = queryParams.get("token");
  const Usertype = queryParams.get("type");
   const isNaviateToDelete = queryParams.get("isDelete") === "true";
  const user_category_main = queryParams.get("user_category_main");
  const id = queryParams.get("id");
  const schemeSecretkey = queryParams.get("secret_key");
  const bookingkey = queryParams.get("booking_key") === "true";

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isTokenChecked, setIsTokenChecked] = useState(false);

  useEffect(() => {
    const formMatch = window.location.pathname.match(/^\/grant-scheme\/form\/(.+)$/);
    const descMatch = window.location.pathname.match(/^\/grant-scheme\/description\/(.+)$/);
    const isGrantSchemedescMatch = window.location.pathname.match(/^\/grant-scheme/);

    const token = localStorage.getItem("access_token_admin");

    // If not authenticated and it's a grant scheme route, redirect to UK login
    if (!token && (formMatch || descMatch || isGrantSchemedescMatch)) {
      const ukWebsiteUrl = process.env.REACT_APP_UK_WEBSITE_URL;
      const externalUrl = `${ukWebsiteUrl}/login_email`;
      window.location.href = externalUrl;
      return;
    }

    // If token and type are in query, set them
    if (Usertoken && Usertype === "user") {
      localStorage.setItem("access_token_admin", Usertoken);
      localStorage.setItem("user_type", Usertype);
      localStorage.setItem("user_category_main", user_category_main);
      localStorage.setItem("id", id);
      localStorage.setItem("isNaviateToDelete", isNaviateToDelete);
      localStorage.removeItem("login_Details");

      setIsAuthenticated(true);
         const currentPath = window.location.pathname;
      if (bookingkey === true) {
        const ukWebsiteUrl = process.env.REACT_APP_UK_WEBSITE_URL;
        window.location.href = `${ukWebsiteUrl}/venue-slot-booking-details`;
      }else if(currentPath.includes("/user/delete-account")){
            navigate("/user/delete-account");
      } else if (!schemeSecretkey || schemeSecretkey === "null" || bookingkey === false) {
        navigate("/profile");
      } else {
        navigate(`/grant-scheme/form/${schemeSecretkey}`);
      }
    } else {
      // Just set auth status from existing token
      setIsAuthenticated(!!token);
    }

    setIsTokenChecked(true);
  }, [Usertoken, Usertype, navigate]);

  // Token expiration check
  useEffect(() => {
    const token = localStorage.getItem("access_token_admin");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const isExpired = decoded.exp < Date.now() / 1000;
        if (isExpired) {
          localStorage.clear();
          navigate("/admin-login");
        }
      } catch (error) {
        console.error("Invalid token");
        localStorage.clear();
        navigate("/admin-login");
      }
    }
  }, [navigate]);

  // const routesBlog = (
  //   <Routes>
  //     <Route path="/" element={<Login apifun={adminloginApi} />} />
  //     <Route path="/admin-login" element={<Login apifun={adminloginApi} />} />
  //     <Route path="/page-register" element={<SignUp />} />
  //     <Route path="/page-forgot-password" element={<ForgotPassword />} />
  //     {/* ✅ Add your route here */}
  //     <Route path="/booking-details/:id" element={<BookingDetails />} />
  //     {useCheckRoute() && <Route path="/*" element={<Error404 />} />}
      
  //   </Routes>
  // );

  // if (!isTokenChecked) {
  //   return (
  //     <div className="vh-100">
  //       <div id="preloader">
  //         <div className="sk-three-bounce">
  //           <div className="sk-child sk-bounce1"></div>
  //           <div className="sk-child sk-bounce2"></div>
  //           <div className="sk-child sk-bounce3"></div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // return isAuthenticated ? (
  //   <Suspense
  //     fallback={
  //       <div id="preloader">
  //         <div className="sk-three-bounce">
  //           <div className="sk-child sk-bounce1"></div>
  //           <div className="sk-child sk-bounce2"></div>
  //           <div className="sk-child sk-bounce3"></div>
  //         </div>
  //       </div>
  //     }
  //   >
  //    <PrivateRoute>
  //     <Index />
  //   </PrivateRoute>
  //   </Suspense>
  // ) : (
  //   <div className="vh-100">
  //     <Suspense
  //       fallback={
  //         <div id="preloader">
  //           <div className="sk-three-bounce">
  //             <div className="sk-child sk-bounce1"></div>
  //             <div className="sk-child sk-bounce2"></div>
  //             <div className="sk-child sk-bounce3"></div>
  //           </div>
  //         </div>
  //       }
  //     >
  //       {routesBlog}
  //     </Suspense>
  //   </div>
  // );
  return (
  <Suspense fallback="Loading">
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Login apifun={adminloginApi} />} />
      <Route path="/admin-login" element={<Login apifun={adminloginApi} />} />
      <Route path="/page-register" element={<SignUp />} />
      <Route path="/page-forgot-password" element={<ForgotPassword />} />
      <Route path="/booking-details/:id" element={<BookingDetails />} />

      {/* Private routes */}
      <Route
        path="/*"
        element={
          <PrivateRoute>
            <Index />
          </PrivateRoute>
        }
      />

      {/* 404 fallback */}
       <Route path="*" element={<Error404 />} />
    </Routes>
  </Suspense>
);
}

export default withRouter(App);
