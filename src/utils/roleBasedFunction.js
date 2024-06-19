// useRoleRedirect.js
import { useNavigate } from "react-router-dom";

const useRoleRedirect = () => {
  const navigate = useNavigate();

  const redirect = (roleLevel) => {
    if (roleLevel === 2) {
      navigate("/Organization", { replace: true });
    } else if (roleLevel === 1) {
      navigate("/AdminDashboard", { replace: true });
    } else {
      navigate("/Home", { replace: true });
    }
  };

  return redirect;
};

export default useRoleRedirect;
