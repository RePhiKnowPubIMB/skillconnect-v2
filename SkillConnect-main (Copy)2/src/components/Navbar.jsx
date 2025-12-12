import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiSearch, FiUser, FiSettings, FiLogOut, FiBook, FiMessageSquare, FiCalendar } from 'react-icons/fi';
import { auth, db } from '../firebase/config';
import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

function Navbar() {
  const [query, setQuery] = useState('');
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        // Fetch user role from Firestore
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userSnapshot = await getDoc(userDocRef);
          
          if (userSnapshot.exists()) {
            const userData = userSnapshot.data();
            setUserRole(userData.role);
          }
        } catch (error) {
          console.error('Error fetching user role:', error);
        }
      } else {
        setUserRole(null);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest('.user-menu-container')) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserMenu]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUserRole(null);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

    // Dynamic navigation based on role
  const getNavLinks = () => {
    if (!user) {
      // Not logged in - show browse options
      return [
        { name: 'Browse Courses', to: '/browse' },
        { name: 'Find Mentors', to: '/mentors' },
      ];
    } else if (userRole === 'learner') {
      // Learner - show browse options + dashboard
      return [
        { name: 'Browse Courses', to: '/browse' },
        { name: 'Find Mentors', to: '/mentors' },
        { name: 'Dashboard', to: '/dashboard/learn' },
      ];
    } else if (userRole === 'teacher') {
      // Teacher - show teacher-specific options
      return [
        { name: 'Dashboard', to: '/dashboard/teach' },
      ];
    }
    return [];
  };

  const navLinks = getNavLinks();

  return (
    <header className="glass-header sticky top-0 z-40 shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-brand-blue">
          <span className="inline-block rounded bg-brand-blue/10 px-2 py-1 text-sm font-semibold text-brand-blue">Skill</span>
          <span className="inline-block text-gray-900">Connect</span>
        </Link>

        <div className="hidden flex-1 items-center gap-4 md:flex">
          <div className="relative w-full max-w-md">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="What do you want to learn?"
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm text-gray-700 outline-none transition focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>

          <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `transition hover:text-brand-blue ${isActive ? 'text-brand-blue' : ''}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative user-menu-container">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-brand-blue hover:text-brand-blue"
              >
                <img
                  src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email)}&background=3B82F6&color=fff`}
                  alt="User"
                  className="h-6 w-6 rounded-full"
                />
                <span className="hidden md:inline">{user.displayName || 'User'}</span>
              </button>
              
              {showUserMenu && (
                <div className="glass-card absolute right-0 mt-2 w-56 rounded-xl shadow-lg py-2">
                  <Link
                    to="/settings/profile"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-white/50 transition"
                    onClick={() => setShowUserMenu(false)}
                  >
                    <FiUser className="text-gray-500" />
                    Profile Settings
                  </Link>
                  <Link
                    to="/settings/account"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-white/50 transition"
                    onClick={() => setShowUserMenu(false)}
                  >
                    <FiSettings className="text-gray-500" />
                    Account Settings
                  </Link>
                  <hr className="my-2 border-gray-200/50" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50/50 transition"
                  >
                    <FiLogOut className="text-red-500" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/signin"
                className="hidden rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-brand-blue hover:text-brand-blue md:inline-block"
              >
                Sign In
              </Link>
              <Link
                to="/teach"
                className="rounded-full bg-brand-teal px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600"
              >
                Start Teaching
              </Link>
            </>
          )}
          {user && userRole === 'teacher' && (
            <Link
              to="/dashboard/teach/services/new"
              className="rounded-full bg-brand-teal px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600"
            >
              Create Service
            </Link>
          )}
        </div>
      </nav>

      {/* Compact layout for mobile */}
      <div className="flex flex-col gap-3 px-4 pb-4 md:hidden">
        <div className="relative">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="What do you want to learn?"
            className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm text-gray-700 outline-none transition focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>
        <div className="flex items-center justify-between text-sm font-medium text-gray-600">
          {navLinks.slice(0, 3).map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition hover:text-brand-blue ${isActive ? 'text-brand-blue' : ''}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          {user ? (
            <button
              onClick={handleLogout}
              className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-600 hover:bg-red-50"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/signin"
              className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-brand-blue hover:text-brand-blue"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
