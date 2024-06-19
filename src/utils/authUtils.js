// authUtils.js
export const getLoginDetails = () => {
  try {
    const data = localStorage.getItem("login_Details");
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Error parsing login_Details:", error);
    return null;
  }
};

export const getUserEmail = () => {
  const loginDetails = getLoginDetails();
  return loginDetails?.user?.email || "";
};
