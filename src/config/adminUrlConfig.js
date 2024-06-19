export const BASE_URL = process.env.REACT_APP_BASE_URL;

//scheme base url
export const SCHEME_BASE_URL = process.env.REACT_APP_SCHEME_BASE_URL;

//export booking url
export const BOOKING_BASE_URL = process.env.REACT_APP_BOOKING_URL 

//auth url
export const LOGIN_URL = "/api/admin/login/admin";

// User url
export const GET_USER_URL = "/api/admin/getUserLevel";

//  CATEGORIES TYPE
export const GET_ADMIN_CATEGORY_TYPE_URL =
  "/api/admin/findUserCategoryTypeBYMainCategory";

// SUB CATEGORIES URL
export const GET_ADMIN_SUB_CATEGORY_URL =
  "/api/admin/findUserCategorySubTypeByUserCategoryTypeId/";

//INSITUTE REGISTRATION EXCEL IMPORT
export const IMPORT_ADMIN_EXCEL = "/api/admin/importRegistration";
export const GET_ORGANISATION_LIST =
  "/api/admin/getRegistrationOrganizationData";

// INSITUTE VERFICATION
export const GET_ID_INSITUTE_VERFICATION_URL =
  "/api/admin/getRegistrationOrganizationDataById/";
export const INSERT_INCORRECT_VERIFICATION_FORM_URL =
  "/api/admin/insertCorrection";
export const GET_ID_INSITUTE_CLEAR_VERFIDATION_URL =
  "/api/admin/generateOrganizationAtom";

// INDIVIDUAL URL
export const GET_INDIVIDUAL_LIST = "/api/admin/getRegisteredUser";
export const GET_ID_INDIVIDUAL_VERFICATION_URL =
  "/api/admin/getRegisteredUserById/";
export const GET_ID_INDIVIDUAL_CLEAR_VERFIDATION_URL =
  "/api/admin/generateIndivisualAtom";

// PASS VERIFY LIST URL
export const GET_VERIFIED_LIST = "/api/admin/getUsersVerifiedList";
export const GET_VERIFIED_VIEW_LIST = "/api/admin/getUsersVerifiedListById/";

// GET CORRECTION API
export const GET_CORRECTION_LIST = "/api/admin/getCorrection";
// Admin Communicate
export const GET_NOTIFICATION_FOR_VALUES = "api/getAllNotificationForData";
export const GET_CATEGORIES = "api/admin/getUserCategiryMain";
export const GET_CATEGORIES_TYPE = "api/admin/findUserCategoryType";
export const GET_CATEGORY_SUB_TYPE =
  "api/admin/findUserCategorySubTypeByUserCategoryTypeId";
export const POST_DATA = "api/addNotificationAndSendNotification";
export const GET_COMMUNICATION_DATA = "api/getAllNotificationData";
export const GET_NEW_NOTIFICATION_DETAILS_BY_ID =
  "api/getViewUsersNotificationDetailsBYID";
export const GET_ALL_WEBSITE_NOTIFICATION = "api/getAllWebsiteNotification";

export const VIEW_WEBSITE_NOTIFICATION =
  "api/getViewWebsiteNotificationDetailsBYID";

export const UPDATE_USER_NOTIFICATION_STATUS =
  "api/getUpdateUsersNotificationStatus";

export const UPDATE_WEBSITE_NOTIFICATION_STATUS =
  "api/getUpdateWebsiteNotificationStatus";

// event related api
export const POST_EVENT = "api/addEventCalenderData";
export const EDIT_EVENT = "api/updateEventCalenderData";
export const UPDATE_EVENT_STATUS = "api/getUpdateEventCalenderStatus";
export const GET_ALL_EVENT_CALENDAR_DATA = "api/getEventCalenderAllData";
export const PREVIEW_EVENT_CALENDAR_DATA =
  "api/getViewEvenCalendertDetailsBYID";
  export const GET_EVENT_TYPE_LIST = "api/eventList";

//grievance Ticket end points
export const getAllUserGrievanceTicketEndPoint = "api/user/getAllTicketData";
export const getAllUserGrievanceNotificationEndPoint = "api/getAllNotificationData";
export const getSingleUserGrievanceTicketEndPoint = "api/user/getTicketHistory";
export const addUserGrievanceTicketReplyEndPoint = "api/user/addTicketReply";
export const addGrievanceTicketEndPoint = "api/user/addTicketData";
export const getAllGrievanceTicketEndPoint = "api/admin/getAllTicketData";
export const getSingleGrievanceTicketEndPoint = "api/admin/getTicketHistory";
export const addGrievanceTicketReplyEndPoint = "api/admin/addTicketReply";
export const updateStatusPriorityGrievanceTicketEndPoint =
  "api/admin/updateTicketStatus";

export const CREATE_ADMIN_URL = "/api/admin/createDSO";
export const UPDATE_ADMIN_URL = "/api/admin/updateDSO";
export const GET_DSO_URL = "/api/admin/getAllDSO";
export const GET_DSO_ADMIN_CATEGORY_URL = "/api/admin/adminCategoryType";

export const BOOKING_URL = "/api/auth/v3/checkAndGet/booking"
export const BOOKING_DETAILS = "/api/auth/booking"
export const BOOKING_LIST = "/api/auth/admin/homescreen/booking"
export const BOOKING_STATUS = "/api/auth/v3/checkAndGet/booking"

// USER DELETE API
export const USER_DELETE_URL = "/api/user/delete-account"
