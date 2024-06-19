import React, {
    Component,
    useContext,
    useEffect,
    useReducer,
    useState,
  } from "react";
  import { MenuList } from "./Menu";
  import { Link } from "react-router-dom";
  import Collapse from "react-bootstrap/Collapse"; /// Link
  
  const UserSidebar = ({ state, setState, menuListData }) => {
    let path = window.location.pathname;
    path = path.split("/");
    path = path[path.length - 1];

    const formMatch  = window.location.pathname.match(/^\/grant-scheme\/form\/(.+)$/);
    const descMatch  = window.location.pathname.match(/^\/grant-scheme\/description\/(.+)$/);
    const isGrantSchemedescMatch = window.location.pathname.match(/^\/grant-scheme/);

    useEffect(()=>{
      if(path==="user-grievance-management/ticket" || "user-grievance-management/notification"){
        setState({ active: "Grievance Management" });
      }
      else if(formMatch || descMatch || isGrantSchemedescMatch){
        setState({ active: "Schemes & Scholarship" });
      }else{
        setState({ active: "" });
      }
    },[path]);
    

    // console.log("path======>",path);
    // console.log("menuListData======>",menuListData);
  
    const handleMenuActive = (status) => {
      setState({ active: status });
      if (state.active === status) {
        setState({ active: "" });
      }
    };
    const handleSubmenuActive = (status) => {
      setState({ activeSubmenu: status });
      if (state.activeSubmenu === status) {
        setState({ activeSubmenu: "" });
      }
    };
    return (
      <>
        {menuListData?.map((data, index) => {
          let menuClass = data.classsChange;
          if (menuClass === "menu-title") {
            return (
              <li className={menuClass} key={index}>
                {data.title}
              </li>
            );
          } else {
            return (
              <li
                className={` ${state.active === data.title ?"mm-active" : ""}`}
                key={index}
              >
                {data.content && data.content.length > 0 ? (
                  <>
                    <Link
                      to={"#"}
                      className="has-arrow"
                      onClick={() => {
                        handleMenuActive(data.title);
                      }}
                    >
                      {data.iconStyle}{" "}
                      <span className="nav-text">
                        {data?.title}
                        {data?.update && data?.update?.length > 0 ? (
                          <span className="badge badge-xs badge-danger ms-2">
                            {data?.update}
                          </span>
                        ) : (
                          ""
                        )}
                      </span>
                    </Link>
                    <Collapse in={state.active === data.title ? true : false}>
                      <ul
                        className={`${
                          menuClass === "mm-collapse" ? "mm-show" : ""
                        }`}
                      >
                        {data.content &&
                          data.content.map((data, index) => {
                            return (
                              <li
                                key={index}
                                className={`${
                                  state.activeSubmenu === data.title
                                    ? "mm-active"
                                    : ""
                                }`}
                              >
                                {data.content && data.content.length > 0 ? (
                                  <>
                                    <Link
                                      to={data.to}
                                      className={data.hasMenu ? "has-arrow" : ""}
                                      onClick={() => {
                                        handleSubmenuActive(data.title);
                                      }}
                                    >
                                      {data.title}
                                    </Link>
                                    <Collapse
                                      in={
                                        state.activeSubmenu === data.title
                                          ? true
                                          : false
                                      }
                                    >
                                      <ul
                                        className={`${
                                          menuClass === "mm-collapse"
                                            ? "mm-show"
                                            : ""
                                        }`}
                                      >
                                        {data.content &&
                                          data.content.map((data, index) => {
                                            return (
                                              <>
                                                <li key={index}>
                                                  {data.title=="View My Booking" || data.title=="Book A Slot"
                                                  ?
                                                  <a href={data.to} target="_blank" rel="noopener noreferrer" className="booking-links">
                                                    {data.title}
                                                  </a>
                                                  :
                                                  <Link
                                                    className={`${
                                                      path === data.to
                                                        ? "mm-active"
                                                        : ""
                                                    }`}
                                                    to={data.to}
                                                  >
                                                    {data.title}
                                                  </Link>
                                                  }
                                                </li>
                                              </>
                                            );
                                          })}
                                      </ul>
                                    </Collapse>
                                  </>
                                ) : (
                                  data.title=="View My Booking" || data.title=="Book A Slot"?
                                    <a href={data.to} target="_blank" rel="noopener noreferrer" className="booking-links">
                                      {data.title}
                                    </a>
                                    :
                                  <Link to={data.to}>{data.title}</Link>
                                  
                                )}
                              </li>
                            );
                          })}
                      </ul>
                    </Collapse>
                  </>
                ) : (
                  <Link to={data.to} onClick={() => {
                    handleMenuActive(data.title);
                    if(data.title=="Schemes & Scholarship"){
                      localStorage.setItem("activeTab", "schemes");
                    }
                  }}>
                    {data.iconStyle}
                    <span className="nav-text">{data.title}</span>
                  </Link>
                )}
              </li>
            );
          }
        })}
      </>
    );
  };
  
  export default UserSidebar;
  