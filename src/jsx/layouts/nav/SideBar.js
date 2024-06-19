/// Menu
//import Metismenu from "metismenujs";
import React, { useContext, useReducer, useState, useEffect } from "react";
/// Scroll
import PerfectScrollbar from "react-perfect-scrollbar";

//import { Dropdown } from "react-bootstrap";
import { useScrollPosition } from "@n8tb1t/use-scroll-position";
import { ThemeContext } from "../../../context/ThemeContext";
//import LogoutPage from './Logout';

/// Image7

import { CommunityMenuList, SubAdminMenuList, SubAdminMenuListWithInv, VenueManagerList } from "./Menu";
import { AdminMenuList } from "./Menu";
import AdminSidebar from "./AdminSidebar";
import VenueManagerSidebar from "./VenueManagerSidebar";
import { AuthContext } from "../../../context/AuthContext";
import UserSidebar from "./UserSidebar";
import { getAllUserProfileList } from "../../../services/userApiService/userService";

const reducer = (previousState, updatedState) => ({
  ...previousState,
  ...updatedState,
});

const initialState = {
  active: "",
  activeSubmenu: "",
};

const SideBar = () => {
  const { user, USER_LEVEL, userData } = useContext(AuthContext);

  const [userMenuList, setUserMenuList] = useState([
    {
      title: "Grievance Management",
      classsChange: "mm-collapse",
      iconStyle: <i class="bi bi-ticket-perforated-fill"></i>,
      content: [
        {
          title: "Tickets",
          to: "user-grievance-management/ticket",
        },
        {
          title: "Notifications",
          to: "user-grievance-management/notification",
        }
      ],
    },
    {
      title: "Account Management",
      classsChange: "mm-collapse",
      iconStyle: <i class="bi bi-ticket-perforated-fill"></i>,
      content: [
        {
          title: "Delete Account",
          to: "user/delete-account",
        },

      ],
    }
  ]);
  const loginDetails = JSON.parse(localStorage.getItem("login_Details"));
  const usertype = localStorage.getItem("user_type");

  const id = localStorage.getItem('id');
  const userCategoryMain = localStorage.getItem('user_category_main');

  const {
    iconHover,
    sidebarposition,
    headerposition,
    sidebarLayout,
    ChangeIconSidebar,
  } = useContext(ThemeContext);

  const [state, setState] = useReducer(reducer, initialState);

  // let handleheartBlast = document.querySelector(".heart");
  // function heartBlast() {
  //   return handleheartBlast.classList.toggle("heart-blast");
  // }

  const [hideOnScroll, setHideOnScroll] = useState(true);
  useScrollPosition(
    ({ prevPos, currPos }) => {
      const isShow = currPos.y > prevPos.y;
      if (isShow !== hideOnScroll) setHideOnScroll(isShow);
    },
    [hideOnScroll]
  );

  //let scrollPosition = useScrollPosition();
  /// Path

  /// Active menu

  // const filteredSuperAdminMenuList = SuperAdminMenuList.filter((item) => {
  //   if (item?.title === "Client" && loginDetails?.user?.client_id > 0) {
  //     return false;
  //   }
  //   if (
  //     item?.title === "users Category" &&
  //     loginDetails?.user?.client_id === 0
  //   ) {
  //     return false;
  //   }
  //   return true;
  // });

  const fetchUserData = async () => {
    try {
      const response = await getAllUserProfileList(userCategoryMain, id);
      console.log(response?.data?.data);
      const updatedMenu = [...userMenuList];
      // setUserData(response?.data?.data);
      if (response?.data?.data?.sub_category_type == 1) {
        updatedMenu.push({
          title: "Schemes & Scholarship",
          to: "grant-scheme",
          classsChange: "mm-collapse",
        });
      }

      if (response?.data?.data?.user_category_main == 1) {
        updatedMenu.push(
          {
            title: "My Booking",
            classsChange: "mm-collapse",
            iconStyle: <i className="bi bi-ticket-perforated-fill"></i>,
            content: [
              {
                title: "View My Booking",
                to: process.env.REACT_APP_USER_MY_BOOKING_URL,
              },
            ],
          },
          {
            title: "Book Venue Slot",
            classsChange: "mm-collapse",
            iconStyle: <i className="bi bi-ticket-perforated-fill"></i>,
            content: [
              {
                title: "Book A Slot",
                to: process.env.REACT_APP_BOOKING_VENUE_SLOT_URL,
              },
            ],
          }
        );
      }

      setUserMenuList(updatedMenu);

    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  useEffect(() => {
    if (userCategoryMain && id) {
      fetchUserData();
    }
  }, []);

  return (
    <div
      onMouseEnter={() => ChangeIconSidebar(true)}
      onMouseLeave={() => ChangeIconSidebar(false)}
      className={`dlabnav ${iconHover} ${sidebarposition.value === "fixed" &&
          sidebarLayout.value === "horizontal" &&
          headerposition.value === "static"
          ? hideOnScroll > 120
            ? "fixed"
            : ""
          : ""
        }`}
    //className="dlabnav"
    // className={`dlabnav ${iconHover} ${
    //   sidebarposition.value === "fixed" &&
    //   sidebarLayout.value === "horizontal" &&
    //   headerposition.value === "static"
    //     ? hideOnScroll > 120
    //       ? "fixed"
    //       : ""
    //     : ""
    // }`}
    >
      <PerfectScrollbar className="dlabnav-scroll">
        <ul className="metismenu" id="menu">
          {user?.role === "admin" && user?.user_level == USER_LEVEL.ADMIN && (
            <AdminSidebar
              state={state}
              setState={setState}
              menuListData={AdminMenuList}
            />
          )}
          {/* {user?.role === "admin" &&
            user?.user_level == USER_LEVEL.SUB_ADMIN && (
              <AdminSidebar
                state={state}
                setState={setState}
                menuListData={SubAdminMenuListWithInv} 
              />
            )} */}
          {user?.role === "admin" && user?.user_level == USER_LEVEL.SUB_ADMIN && (
            <AdminSidebar
              state={state}
              setState={setState}
              menuListData={
                userData?.email === "committeeuk@gmail.com"
                  ? CommunityMenuList // Use community-specific menu
                  : SubAdminMenuListWithInv // Default SubAdmin menu
              }
            />
          )}

          {user?.role === "admin" && user?.user_level == 6 && (
            <VenueManagerSidebar
              state={state}
              setState={setState}
              menuListData={VenueManagerList}
            />
          )}

          {usertype === "user" && (
            <UserSidebar
              state={state}
              setState={setState}
              menuListData={userMenuList}
            />
          )}
        </ul>

        {/* <div className="side-bar-profile">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="side-bar-profile-img me-2">
                <img src={user} alt="" />
              </div>
              <div className="profile-info1">
                <h4 className="fs-18 font-w500">Levi Siregar</h4>
                <span>leviregar@mail.com</span>
              </div>
              <div className="profile-button">
                <i className="fas fa-caret-down scale5 text-light"></i>
              </div>
            </div>	
            <div className="d-flex justify-content-between mb-2 progress-info">
              <span className="fs-12"><i className="fas fa-star text-orange me-2"></i>Task Progress</span>
              <span className="fs-12">20/45</span>
            </div>
            <div className="progress default-progress">
              <div className="progress-bar bg-gradientf progress-animated" style={{width: "45%", height:"10px"}} role="progressbar">
                <span className="sr-only">45% Complete</span>
              </div>
            </div>
          </div>
          <div className="copyright">
            <p><strong>Fillow Saas Admin</strong> © 2023 All Rights Reserved</p>
            <p className="fs-12">Made with <span className="heart" onClick={()=>heartBlast()}></span> by DexignLab</p>
          </div> */}
      </PerfectScrollbar>
    </div>
  );
};

export default SideBar;
