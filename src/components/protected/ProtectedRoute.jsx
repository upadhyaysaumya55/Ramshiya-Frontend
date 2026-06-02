import { Navigate } from "react-router-dom";

function ProtectedRoute({

  children,

}) {

  // ====================================
  // GET TOKEN
  // ====================================

  const token =
    localStorage.getItem(
      "adminToken"
    );

  // ====================================
  // CHECK TOKEN
  // ====================================

  if (!token) {

    return (

      <Navigate
        to="/admin/login"
        replace
      />

    );

  }

  // ====================================
  // ALLOW ACCESS
  // ====================================

  return children;

}

export default ProtectedRoute;