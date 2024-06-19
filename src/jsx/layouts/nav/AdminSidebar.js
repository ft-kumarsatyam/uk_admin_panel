import React from "react";
import { Link } from "react-router-dom";
import Collapse from "react-bootstrap/Collapse"; /// Link

const AdminSidebar = ({ state, setState, menuListData }) => {
  const loginDetails = JSON.parse(localStorage.getItem("login_Details"));
  const { name, email, user } = loginDetails || {};
  const token = localStorage.getItem("access_token_admin");
  const userLevel = user?.user_level;

  let path = window.location.pathname;
  path = path.split("/");
  path = path[path.length - 1];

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

  // Enhanced function to determine which menus need login details
  const shouldShareLoginDetails = (menuTitle) => {
    const menusRequiringLogin = [
      "Venue Infra",
      "Scheme Management",
      "Inventory Management",
      "Inventory", // Add any other inventory-related menu titles
      // Add more menu titles as needed
    ];

    return menusRequiringLogin.includes(menuTitle);
  };

  // Function to build URL with complete login parameters
  const buildUrlWithLoginParams = (
    baseUrl,
    includeCompleteUserDetails = false
  ) => {
    const params = new URLSearchParams({
      access_token: token,
    });

    // Include complete login details as a JSON string
    if (includeCompleteUserDetails && loginDetails) {
      params.append("login_details", JSON.stringify(loginDetails));
    } else {
      // Include basic user info
      if (name) params.append("name", name);
      if (email) params.append("email", email);
      if (userLevel) params.append("user_level", userLevel);
    }

    const paramString = params.toString();
    return (
      baseUrl + (baseUrl?.includes("?") ? `&${paramString}` : `?${paramString}`) 
    );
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
              className={` ${state.active === data.title ? "mm-active" : ""}`}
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
                      {data.title}
                      {data.update && data.update.length > 0 ? (
                        <span className="badge badge-xs badge-danger ms-2">
                          {data.update}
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
                        data.content.map((item, index) => {
                          let url = item.to;

                          // Check if the parent menu title requires token sharing
                          if (shouldShareLoginDetails(data.title)) {
                            url = buildUrlWithLoginParams(url, true); // Include complete user details
                          }

                          return (
                            <li
                              key={index}
                              className={`${
                                state.activeSubmenu === item.title
                                  ? "mm-active"
                                  : ""
                              }`}
                            >
                              {item.content && item.content.length > 0 ? (
                                <>
                                  <Link
                                    to={url}
                                    className={item.hasMenu ? "has-arrow" : ""}
                                    onClick={() => {
                                      handleSubmenuActive(item.title);
                                    }}
                                  >
                                    {item.title}
                                  </Link>
                                  <Collapse
                                    in={
                                      state.activeSubmenu === item.title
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
                                      {item.content &&
                                        item.content.map(
                                          (subItem, subIndex) => {
                                            let subUrl = subItem.to;

                                            if (
                                              shouldShareLoginDetails(
                                                data.title
                                              )
                                            ) {
                                              subUrl = buildUrlWithLoginParams(
                                                subUrl,
                                                true
                                              ); // Include complete user details
                                            }

                                            return (
                                              <li key={subIndex}>
                                                <Link
                                                  className={`${
                                                    path === subItem.to
                                                      ? "mm-active"
                                                      : ""
                                                  }`}
                                                  to={subUrl}
                                                >
                                                  {subItem.title}
                                                </Link>
                                              </li>
                                            );
                                          }
                                        )}
                                    </ul>
                                  </Collapse>
                                </>
                              ) : (
                                <Link className="" to={url}>
                                  {item.title}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                    </ul>
                  </Collapse>
                </>
              ) : (
                // For direct menu links (no submenu)
                <Link
                  to={
                    shouldShareLoginDetails(data.title)
                      ? buildUrlWithLoginParams(data.to, true)
                      : data.to
                  }
                >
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

export default AdminSidebar;
