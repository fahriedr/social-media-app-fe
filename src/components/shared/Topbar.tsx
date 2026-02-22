import { Link, useNavigate } from "react-router-dom";

import { Button } from "../ui/button";
import { useUserContext } from "@/context/AuthContext";
import { INITIAL_USER } from "@/context/AuthContext";
import { getAccessToken, setAccessToken } from "@/lib/tokenStore";
import { API_CONFIG } from "@/config/storage";

const Topbar = () => {
  const navigate = useNavigate();
  const { user, setUser, setIsAuthenticated, setAccessToken: setContextAccessToken } = useUserContext();

  const handleLogout = async () => {
    const token = getAccessToken();
    try {
      await fetch(`${API_CONFIG.url}/auth/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
      });
    } catch (error) {
      console.log("Logout API error (continuing anyway):", error);
    }

    setIsAuthenticated(false);
    setUser(INITIAL_USER);
    setContextAccessToken(null);
    setAccessToken(null);
    navigate("/sign-in");
  };

  return (
    <section className="topbar">
      <div className="flex-between py-4 px-5">
        <Link to="/" className="flex gap-3 items-center">
          <img
            src="/assets/images/logo.svg"
            alt="logo"
            width={130}
            height={325}
          />
        </Link>

        <div className="flex gap-4">
          <Button
            variant="ghost"
            className="shad-button_ghost"
            onClick={handleLogout}>
            <img src="/assets/icons/logout.svg" alt="logout" />
          </Button>
          <Link to={`/profile/${user.id}`} className="flex-center gap-3">
            <img
              src={user.avatar || "/assets/icons/profile-placeholder.svg"}
              alt="profile"
              className="h-8 w-8 rounded-full"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Topbar;
