import { USER_DELETE_URL } from "../../config/adminUrlConfig";
import { ApiService } from "../../config/apiServices";
import { GET_USER_PROFILE } from "../../config/user/userUrlConfig";

export const getAllUserProfileList = (category_main_id,user_id) => {
    return ApiService.get(`${GET_USER_PROFILE}${category_main_id}/${user_id}`);
  };

  export const deletUserProfile = () => {
    return ApiService.delete(USER_DELETE_URL);
  };