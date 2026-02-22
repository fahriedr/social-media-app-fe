import { sidebarLinks } from '@/constants';
import { useUserContext } from '@/context/AuthContext';
import { INITIAL_USER } from '@/context/AuthContext';
import { getAccessToken, setAccessToken } from '@/lib/tokenStore';
import { API_CONFIG } from '@/config/storage';
import { INavLink } from '@/types';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { Button } from '../ui';

const LeftSidebar = () => {
  const { pathname } = useLocation()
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
    <nav className='leftsidebar'>
      <div className='flex flex-col gap-11'>
        <Link to="/" className='flex gap-3 items-center'>
          <img src="/assets/images/logo.svg" alt="logo" width={170} height={36} />
        </Link>

        <Link to={`/profile/${user.id}`} className='flex gap-3 items-center'>
          <img
            src={user.avatar || "/assets/icons/profile-placeholder.svg"}
            alt="profile"
            className="h-14 w-14 rounded-full"
          />
          <div className='flex flex-col'>
            <p className='body-bold'>
              {user.name}
            </p>
            <p className='small-regular text-light-3'>
              @{user.username}
            </p>
          </div>
        </Link>

        <ul className='flex flex-col gap-6'>
          {sidebarLinks.map((link: INavLink) => {

            const isActive = pathname === link.route
            return (
              <li key={link.label} className={`leftsidebar-link group ${isActive && 'bg-primary-500'}`}>
                <NavLink to={link.route} className="flex gap-4 items-center p-4">
                  <img
                    src={link.imgURL}
                    alt={link.label}
                    className={`group-hover:invert-white ${isActive && 'invert-white'}`}
                  />
                  {link.label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </div>

      <Button
        variant="ghost"
        className="shad-button_ghost"
        onClick={handleLogout}>
        <img src="/assets/icons/logout.svg" alt="logout" />
        <p className='small-medium lg:base-medium'>Logout</p>
      </Button>
    </nav>
  )
}

export default LeftSidebar