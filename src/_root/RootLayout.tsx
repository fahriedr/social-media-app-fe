
import Bottombar from "@/components/shared/Bottombar";
import LeftSidebar from "@/components/shared/LeftSidebar";
import Topbar from "@/components/shared/Topbar";
import { INITIAL_USER, useUserContext } from "@/context/AuthContext";
import { setAccessToken } from "@/lib/tokenStore";
import { Outlet, useNavigate, Navigate } from "react-router-dom";

const RootLayout = () => {

  const navigate = useNavigate();

  const { isAuthenticated, isLoading, setIsAuthenticated, setUser, setAccessToken: setContextAccessToken } = useUserContext();

  // Redirect to sign-in if not authenticated
  if (!isLoading && !isAuthenticated) {
    return <Navigate to="/sign-in" replace />;
  }

  // Show loading while checking auth
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  const handleLogout = async () => {
    setIsAuthenticated(false);
    setUser(INITIAL_USER);
    setContextAccessToken(null);
    setAccessToken(null);
    navigate("/sign-in")
  }

  return (
    <div className="w-full md:flex">
      <Topbar/>
      <LeftSidebar/>

      <section className="flex flex-1 h-full">
        <Outlet/>
      </section>

      <Bottombar/>
    </div>
  )
}

export default RootLayout