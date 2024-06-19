import React, { useEffect, useState } from "react";
import Select from "react-select";
import swal from "sweetalert";
import { getAllUserProfileList } from "../../../services/userApiService/userService";
import { Button, } from 'react-bootstrap'
import { useNavigate } from "react-router-dom";

const ProfileComp = ({ user_category_main_id, user_id }) => {

  const [profileImage, setProfileImage] = useState(
    "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
  );
  const [userData, setUserData] = useState({});
  const [inputBlog, setInputBlog] = useState([]);
  const [userProfileImage, setUserProfileImage] = useState(null);




  // Replace with your options
  const options2 = []; // Gender options
  const options3 = []; // Country options
  const options4 = []; // City options
  const id = localStorage.getItem('id');
  const userCategoryMain = localStorage.getItem('user_category_main');
  // console.log(userCategoryMain);
  const navigate = useNavigate();


  const [countryOptions, setCountryOptions] = useState([]);
  const [stateOptions, setStateOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);

  const handleChange = (e) => {
    let file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({ ...prevData, [name]: value }));
  }

  const handleSelectChange = (selectedOption, name) => {
    setUserData((prevData) => ({ ...prevData, [name]: selectedOption }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    swal("Saved", "", "success");
  };
  const fetchUserData = async () => {
    try {
      const response = await getAllUserProfileList(userCategoryMain, id);
      setUserData(response?.data?.data);

      if (response?.data?.data?.user_category_main == 1) {
        const documents = response?.data?.data?.indivisual_docs || [];

        // console.log("documents",documents);

        const getDocumentPath = (type) => {
          const doc = documents.find(d => d.doc_name === type);
          return doc ? doc.doc_file : "";
        };

        setUserProfileImage(getDocumentPath("profile_image").replace(/\\\//g, '/'));
      }

    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [userCategoryMain, id]);

  // useEffect(() => {
  //   const isDelete =  localStorage.getItem("isNaviateToDelete"); 
  //   alert(isDelete);
  //    navigate("/user/delete-account");
  //   }, []);

  return (
    <>
      <div className="row">
        <div className="col-xl-3 col-lg-4">
          <div className="card card-bx profile-card author-profile m-b30">
            <div className="card-body">
              <div className="p-5">
                <div className="author-profile">
                  <div
                    className="author-media"
                    style={{ position: "relative", width: "100%", height: "200px" }}
                  >
                    {userProfileImage
                      ? <img
                        src={userProfileImage}
                        alt="Profile"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          borderRadius: "50%",
                        }}
                        onError={(e) => {
                          e.target.onerror = null; // prevent infinite loop
                          e.target.src = profileImage; // fallback image path
                        }}
                      />
                      :
                      <img
                        src={(userData?.indivisual || userData?.organization)?.[9]?.doc_file || profileImage}
                        alt="Profile"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          borderRadius: "50%",
                        }}
                      />
                    }
                    {/* <div
                      className="upload-link"
                      title="Update"
                      style={{ position: "absolute", bottom: "10px", right: "10px" }}
                    >
                      <input
                        type="file"
                        className="update-file"
                        onChange={handleChange}
                        style={{ display: "none" }}
                      />
                      <i
                        className="fa fa-camera"
                        style={{ cursor: "pointer" }}
                        onClick={() => document.querySelector(".update-file").click()}
                      ></i>
                    </div> */}
                  </div>
                  <div className="author-info">
                    <h6 className="title">{userData?.first_name}</h6>
                    <span>{userData?.name_of_legel_entity}</span>
                  </div>
                </div>

              </div>

            </div>
            <div className="card-footer">
              <Button
                variant="danger"
                className="w-100 text-white"
                onClick={() => navigate("/user/delete-account")}
              >
                Delete Account
              </Button>
              {/* Other footer elements */}
            </div>
          </div>
        </div>
        <div className="col-xl-9 col-lg-8">
          <div className="card profile-card card-bx m-b30">
            {/* <div className="card-header">
              <h6 className="title"> Account Setup </h6>
            </div> */}
            <form className="profile-form">
              <div className="card-body">
                <div className="row">
                  {inputBlog?.map((item, ind) => (
                    <div className="col-sm-6 m-b30" key={ind}>
                      <label className="form-label">{item.label}</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={item.value}
                      />
                    </div>
                  ))}
                  <div className="col-sm-6 m-b30">
                    <label className="form-label">Atom ID</label>
                    <input
                      type="text"
                      onChange={handleInputChange}
                      className="form-control"
                      value={userData?.atom_id}
                      name="registration number"


                    />
                  </div>

                  <div className="col-sm-6 m-b30">
                    <label className="form-label">Email address</label>
                    <input
                      type="text"
                      className="form-control"
                      value={userData?.email || ""}
                      name="email"
                      onChange={handleInputChange}

                    />
                  </div>

                  <div className="col-sm-6 m-b30">
                    <label className="form-label">Phone</label>
                    <input
                      type="text"
                      onChange={handleInputChange}
                      className="form-control"
                      value={(userData?.indivisual || userData?.organization)?.mobile}
                      name="phone"

                    />
                  </div>


                  <div className="col-sm-6 m-b30">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      onChange={handleInputChange}
                      className="form-control"
                      value={(userData?.indivisual || userData?.organization)?.address}
                      name="address"
                    />
                  </div>

                  <div className="col-sm-6 m-b30">
                    <label className="form-label">Pincode</label>
                    <input
                      type="text"
                      onChange={handleInputChange}
                      className="form-control"
                      value={(userData?.indivisual || userData?.organization)?.pincode}
                      name="pincode"
                    />
                  </div>
                  <div className="col-sm-6 m-b30">
                    <label className="form-label">Country</label>
                    <input
                      type="text"
                      className="form-control"
                      value={(userData?.indivisual || userData?.organization)?.country_name || ""}
                      readOnly
                    />
                  </div>
                  <div className="col-sm-6 m-b30">
                    <label className="form-label">State</label>
                    <input
                      type="text"
                      className="form-control"
                      value={(userData?.indivisual || userData?.organization)?.state_name || ""}
                      readOnly
                    />
                  </div>
                  <div className="col-sm-6 m-b30">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control"
                      value={(userData?.indivisual || userData?.organization)?.city_name || ""}
                      readOnly
                    />
                  </div>
                </div>
              </div>
              {/* <div className="card-footer justify-content-end">
               
                <button className="btn btn-primary" onClick={handleSubmit}>
                  Save
                </button>
              </div> */}
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileComp;
