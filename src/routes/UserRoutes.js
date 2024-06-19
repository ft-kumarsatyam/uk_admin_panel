import ProfileComp from "../admin/admincomponent/Profile/ProfileComp";
import SchemeDetails from "../jsx/components/Scheme/SchemeDetails";
import SchemeForm from "../jsx/components/Scheme/SchemeForm";
import SubmittedSchemeForm from "../jsx/components/Scheme/SubmittedSchemeForm";
import UserSchemes from "../jsx/components/Users/UserSchemes";
import UserTicket from "../jsx/components/Users/UserTicket";
import UserNotification from "../jsx/components/Users/UserNotification";
import DeleteUserAccount from "../jsx/components/Users/DeleteUserAccount";


export const allUserroutes = [
  { url: "", component: <ProfileComp/> },
  {
    url: "profile",
    component: <ProfileComp />,
  },
  {
    url: "user-grievance-management/ticket",
    component: <UserTicket />,
  },
  {
    url: "user-grievance-management/notification",
    component: <UserNotification />,
  },
  {
    url: "grant-scheme",
    component: <UserSchemes />,
  },
  {
    url: "grant-scheme/description/:encryptedSchemeId",
    component: <SchemeDetails />,
  },
  {
    url: "grant-scheme/form/:encryptedSchemeId",
    component: <SchemeForm />,
  },
  {
    url: "grant-scheme/submitted-form/:encryptedFormId",
    component: <SubmittedSchemeForm />,
  },
  {
    url: "user/delete-account",
    component: <DeleteUserAccount/>,
  },
];
