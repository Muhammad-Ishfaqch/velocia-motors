// import React, { useState, useEffect, useRef } from 'react';
// import { Search, SlidersHorizontal, Menu, X, Car, Sun, Moon, User, LogOut, UserCircle2 } from 'lucide-react';
// import { useTheme } from '../context/ThemeContext.jsx';
// import { useAuth } from '../context/AuthContext.jsx';
// import ProfileModal from './ProfileModal.jsx';

// export default function Navbar({ onNavigate, activeView, onOpenSearch, onOpenCompare, compareList, onOpenTestDrive }) {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [profileMenuOpen, setProfileMenuOpen] = useState(false);
//   const [profileModalOpen, setProfileModalOpen] = useState(false);
//   const { theme, toggleTheme } = useTheme();
//   const { user, isAuthenticated, logout, openAuthModal } = useAuth();
//   const barRef = useRef(null);
//   const profileMenuRef = useRef(null);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 40);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Keep a CSS variable in sync with the navbar's real rendered height so
//   // every page below it can pad itself correctly instead of guessing a
//   // fixed pixel value (which drifts whenever the navbar's content changes
//   // and causes content to overlap underneath the fixed navbar).
//   useEffect(() => {
//     if (!barRef.current) return;
//     const el = barRef.current;

//     const updateHeight = () => {
//       document.documentElement.style.setProperty('--navbar-height', `${el.offsetHeight}px`);
//     };

//     updateHeight();
//     const observer = new ResizeObserver(updateHeight);
//     observer.observe(el);
//     window.addEventListener('resize', updateHeight);
//     return () => {
//       observer.disconnect();
//       window.removeEventListener('resize', updateHeight);
//     };
//   }, [scrolled]);

//   // Close the profile dropdown when clicking anywhere outside it.
//   useEffect(() => {
//     if (!profileMenuOpen) return;
//     const handleClickOutside = (e) => {
//       if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
//         setProfileMenuOpen(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [profileMenuOpen]);

//   const handleNavClick = (viewId) => {
//     setMobileMenuOpen(false);
//     if (viewId === 'home') {
//       onNavigate('home');
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     } else if (viewId === 'models') {
//       onNavigate('home');
//       setTimeout(() => {
//         const el = document.getElementById('models-section');
//         if (el) el.scrollIntoView({ behavior: 'smooth' });
//       }, 100);
//     } else if (viewId === 'inventory') {
//       onNavigate('inventory', 'ALL');
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     } else if (viewId === 'electric') {
//       onNavigate('inventory', 'Electric');
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     } else if (viewId === 'experience') {
//       onNavigate('home');
//       setTimeout(() => {
//         const el = document.getElementById('experience-section');
//         if (el) el.scrollIntoView({ behavior: 'smooth' });
//       }, 100);
//     } else if (viewId === 'about') {
//       onNavigate('home');
//       setTimeout(() => {
//         const el = document.getElementById('why-velocia');
//         if (el) el.scrollIntoView({ behavior: 'smooth' });
//       }, 100);
//     }
//   };

//   const handleLogout = async () => {
//     setProfileMenuOpen(false);
//     await logout();
//   };

//   const AccountButton = ({ mobile = false }) => {
//     if (isAuthenticated) {
//       return (
//         <button
//           onClick={() => setProfileMenuOpen(o => !o)}
//           className={mobile ? 'btn btn-link text-offwhite p-1 d-flex align-items-center gap-2' : 'btn btn-link p-0 text-decoration-none d-flex align-items-center'}
//           title="My Account"
//           aria-label="Open account menu"
//         >
//           {user?.avatar ? (
//             <img src={user.avatar} alt={user.first_name} className="rounded-circle" style={{ width: 32, height: 32, objectFit: 'cover', border: '1px solid var(--velocia-border)' }} />
//           ) : (
//             <span className="rounded-circle d-flex align-items-center justify-content-center bg-bronze text-graphite fw-bold" style={{ width: 32, height: 32, fontSize: '13px' }}>
//               {(user?.first_name?.[0] || '') + (user?.last_name?.[0] || '')}
//             </span>
//           )}
//           {mobile && <span className="text-sm">{user?.first_name}</span>}
//         </button>
//       );
//     }
//     return (
//       <button
//         onClick={() => { setMobileMenuOpen(false); openAuthModal('login'); }}
//         className="btn btn-link text-offwhite p-2 text-decoration-none"
//         title="Sign In"
//         aria-label="Sign in or create an account"
//       >
//         <User size={20} />
//       </button>
//     );
//   };

//   return (
//     <nav className={`navbar navbar-expand-lg fixed-top navbar-velocia py-3 transition-all ${scrolled ? 'shadow-lg py-2' : ''}`}>
//       <div className="container-fluid px-4 px-lg-5" ref={barRef}>
//         {/* Left: Mobile menu toggle + Brand Logo */}
//         <div className="d-flex align-items-center gap-2 gap-lg-0">
//           <button 
//             className="btn btn-link text-offwhite d-lg-none p-1"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             title="Menu"
//             aria-label="Toggle navigation menu"
//           >
//             {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
//           </button>

//           <a 
//             className="navbar-brand d-flex align-items-center text-offwhite fw-bold fs-4 text-decoration-none m-0" 
//             href="#home"
//             onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
//           >
//             <span className="text-bronze me-2 font-display fs-3">V</span>
//             <span className="font-display tracking-widest uppercase">VÉLOCIA</span>
//             <span className="text-muted fs-6 ms-2 font-mono d-none d-sm-inline">MOTORS</span>
//           </a>
//         </div>

//         {/* Desktop Navigation Links */}
//         <div className="collapse navbar-collapse justify-content-center d-none d-lg-flex">
//           <ul className="navbar-nav align-items-center gap-4">
//             <li className="nav-item">
//               <button onClick={() => handleNavClick('models')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">Models</button>
//             </li>
//             <li className="nav-item">
//               <button onClick={() => handleNavClick('inventory')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">Inventory</button>
//             </li>
//             <li className="nav-item">
//               <button onClick={() => handleNavClick('electric')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">Electric</button>
//             </li>
//             <li className="nav-item">
//               <button onClick={() => handleNavClick('experience')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">Experience</button>
//             </li>
//             <li className="nav-item">
//               <button onClick={() => handleNavClick('about')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">About</button>
//             </li>
//           </ul>
//         </div>

//         {/* Right: Search, Compare, Theme, Account, Book a Test Drive */}
//         <div className="d-flex align-items-center gap-2 gap-lg-3">
//           <button 
//             onClick={onOpenSearch} 
//             className="btn btn-link text-offwhite p-2 text-decoration-none position-relative"
//             title="Search Inventory"
//           >
//             <Search size={20} />
//           </button>

//           <button 
//             onClick={onOpenCompare} 
//             className="btn btn-link text-offwhite p-2 text-decoration-none position-relative"
//             title="Compare Vehicles"
//           >
//             <SlidersHorizontal size={20} />
//             {compareList.length > 0 && (
//               <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-bronze text-graphite fw-bold" style={{ fontSize: '10px' }}>
//                 {compareList.length}
//               </span>
//             )}
//           </button>

//           <button
//             onClick={toggleTheme}
//             className="theme-toggle-btn"
//             title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
//             aria-label="Toggle light and dark theme"
//           >
//             {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
//           </button>

//           {/* Account / Profile */}
//           <div className="position-relative d-none d-lg-block" ref={profileMenuRef}>
//             <AccountButton />
//             {profileMenuOpen && isAuthenticated && (
//               <div
//                 className="position-absolute end-0 mt-2 bg-dark border border-secondary animate-fade-in"
//                 style={{ minWidth: '220px', zIndex: 1075 }}
//               >
//                 <div className="p-3 border-bottom border-secondary">
//                   <div className="text-offwhite fw-bold text-sm">{user?.first_name} {user?.last_name}</div>
//                   <div className="text-muted text-xs">{user?.email}</div>
//                 </div>
//                 <button
//                   className="btn btn-link text-offwhite w-100 text-start text-decoration-none px-3 py-2 d-flex align-items-center gap-2 text-sm"
//                   style={{ borderRadius: 0 }}
//                   onClick={() => { setProfileMenuOpen(false); setProfileModalOpen(true); }}
//                 >
//                   <UserCircle2 size={16} /> My Profile
//                 </button>
//                 <button
//                   className="btn btn-link text-offwhite w-100 text-start text-decoration-none px-3 py-2 d-flex align-items-center gap-2 text-sm"
//                   style={{ borderRadius: 0 }}
//                   onClick={handleLogout}
//                 >
//                   <LogOut size={16} /> Logout
//                 </button>
//               </div>
//             )}
//           </div>
//           {/* Mobile-only account icon (opens auth or jumps into the mobile menu's account row) */}
//           <div className="d-lg-none">
//             <AccountButton />
//           </div>

//           <button 
//             onClick={onOpenTestDrive}
//             className="btn btn-bronze d-none d-xl-inline-block py-2 px-3 text-xs"
//           >
//             Book a Test Drive
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu Overlay */}
//       {mobileMenuOpen && (
//         <div className="position-absolute top-100 start-0 w-100 bg-graphite border-bottom border-secondary p-4 d-lg-none shadow-2xl animate-fade-in">
//           <ul className="nav flex-column gap-3">
//             <li><button onClick={() => handleNavClick('models')} className="nav-link text-offwhite fs-5 text-start w-100">Models</button></li>
//             <li><button onClick={() => handleNavClick('inventory')} className="nav-link text-offwhite fs-5 text-start w-100">Inventory</button></li>
//             <li><button onClick={() => handleNavClick('electric')} className="nav-link text-offwhite fs-5 text-start w-100">Electric</button></li>
//             <li><button onClick={() => handleNavClick('experience')} className="nav-link text-offwhite fs-5 text-start w-100">Experience</button></li>
//             <li><button onClick={() => handleNavClick('about')} className="nav-link text-offwhite fs-5 text-start w-100">About</button></li>
//             {isAuthenticated && (
//               <>
//                 <li className="pt-3 border-top border-secondary">
//                   <button onClick={() => { setMobileMenuOpen(false); setProfileModalOpen(true); }} className="nav-link text-offwhite fs-5 text-start w-100 d-flex align-items-center gap-2">
//                     <UserCircle2 size={18} /> My Profile
//                   </button>
//                 </li>
//                 <li>
//                   <button onClick={handleLogout} className="nav-link text-offwhite fs-5 text-start w-100 d-flex align-items-center gap-2">
//                     <LogOut size={18} /> Logout
//                   </button>
//                 </li>
//               </>
//             )}
//             <li className="pt-3 border-top border-secondary">
//               <button onClick={() => { setMobileMenuOpen(false); onOpenTestDrive(); }} className="btn btn-bronze w-100 py-3">
//                 Book a Test Drive
//               </button>
//             </li>
//           </ul>
//         </div>
//       )}

//       {profileModalOpen && <ProfileModal onClose={() => setProfileModalOpen(false)} />}
//     </nav>
//   );
// }


import React, { useState, useEffect, useRef } from 'react';
import { Search, SlidersHorizontal, Menu, X, Car, Sun, Moon, User, LogOut, UserCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import ProfileModal from './ProfileModal.jsx';

// Scrolls to a section by id. If the page is still rendering (e.g. we just switched back to the home view),
// keep retrying for ~1.5s instead of silently doing nothing.
function scrollToSection(id, attempts = 15) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (attempts > 0) {
    setTimeout(() => scrollToSection(id, attempts - 1), 100);
  }
}

export default function Navbar({ onNavigate, activeView, onOpenSearch, onOpenCompare, compareList, onOpenTestDrive }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const barRef = useRef(null);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep a CSS variable in sync with the navbar's real rendered height so
  // every page below it can pad itself correctly instead of guessing a
  // fixed pixel value (which drifts whenever the navbar's content changes
  // and causes content to overlap underneath the fixed navbar).
  useEffect(() => {
    if (!barRef.current) return;
    const el = barRef.current;

    const updateHeight = () => {
      document.documentElement.style.setProperty('--navbar-height', `${el.offsetHeight}px`);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    window.addEventListener('resize', updateHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, [scrolled]);

  // Close the profile dropdown when clicking anywhere outside it.
  useEffect(() => {
    if (!profileMenuOpen) return;
    const handleClickOutside = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileMenuOpen]);

  const handleNavClick = (viewId) => {
    setMobileMenuOpen(false);
    if (viewId === 'home') {
      onNavigate('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'models') {
      onNavigate('home');
      setTimeout(() => scrollToSection('models-section'), 100);
    } else if (viewId === 'inventory') {
      onNavigate('inventory', 'ALL');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'electric') {
      onNavigate('inventory', 'Electric');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewId === 'experience') {
      onNavigate('home');
      setTimeout(() => scrollToSection('experience-section'), 100);
    } else if (viewId === 'about') {
      onNavigate('home');
      setTimeout(() => scrollToSection('about'), 100);
    }
  };

  const handleLogout = async () => {
    setProfileMenuOpen(false);
    await logout();
  };

  const AccountButton = ({ mobile = false }) => {
    if (isAuthenticated) {
      return (
        <button
          onClick={() => setProfileMenuOpen(o => !o)}
          className={mobile ? 'btn btn-link text-offwhite p-1 d-flex align-items-center gap-2' : 'btn btn-link p-0 text-decoration-none d-flex align-items-center'}
          title="My Account"
          aria-label="Open account menu"
        >
          {user?.avatar ? (
            <img src={user.avatar} alt={user.first_name} className="rounded-circle" style={{ width: 32, height: 32, objectFit: 'cover', border: '1px solid var(--velocia-border)' }} />
          ) : (
            <span className="rounded-circle d-flex align-items-center justify-content-center bg-bronze text-graphite fw-bold" style={{ width: 32, height: 32, fontSize: '13px' }}>
              {(user?.first_name?.[0] || '') + (user?.last_name?.[0] || '')}
            </span>
          )}
          {mobile && <span className="text-sm">{user?.first_name}</span>}
        </button>
      );
    }
    return (
      <button
        onClick={() => { setMobileMenuOpen(false); openAuthModal('login'); }}
        className="btn btn-link text-offwhite p-2 text-decoration-none"
        title="Sign In"
        aria-label="Sign in or create an account"
      >
        <User size={20} />
      </button>
    );
  };

  return (
    <nav className={`navbar navbar-expand-lg fixed-top navbar-velocia py-3 transition-all ${scrolled ? 'shadow-lg py-2' : ''}`}>
      <div className="container-fluid px-4 px-lg-5" ref={barRef}>
        {/* Left: Mobile menu toggle + Brand Logo */}
        <div className="d-flex align-items-center gap-2 gap-lg-0">
          <button 
            className="btn btn-link text-offwhite d-lg-none p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            title="Menu"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          <a 
            className="navbar-brand d-flex align-items-center text-offwhite fw-bold fs-4 text-decoration-none m-0" 
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
          >
            <span className="text-bronze me-2 font-display fs-3">V</span>
            <span className="font-display tracking-widest uppercase">VÉLOCIA</span>
            <span className="text-muted fs-6 ms-2 font-mono d-none d-sm-inline">MOTORS</span>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <div className="collapse navbar-collapse justify-content-center d-none d-lg-flex">
          <ul className="navbar-nav align-items-center gap-4">
            <li className="nav-item">
              <button onClick={() => handleNavClick('models')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">Models</button>
            </li>
            <li className="nav-item">
              <button onClick={() => handleNavClick('inventory')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">Inventory</button>
            </li>
            <li className="nav-item">
              <button onClick={() => handleNavClick('electric')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">Electric</button>
            </li>
            <li className="nav-item">
              <button onClick={() => handleNavClick('experience')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">Experience</button>
            </li>
            <li className="nav-item">
              <button onClick={() => handleNavClick('about')} className="nav-link text-offwhite bg-transparent border-0 tracking-wide uppercase text-sm fw-medium">About</button>
            </li>
          </ul>
        </div>

        {/* Right: Search, Compare, Theme, Account, Book a Test Drive */}
        <div className="d-flex align-items-center gap-2 gap-lg-3">
          <button 
            onClick={onOpenSearch} 
            className="btn btn-link text-offwhite p-2 text-decoration-none position-relative"
            title="Search Inventory"
          >
            <Search size={20} />
          </button>

          <button 
            onClick={onOpenCompare} 
            className="btn btn-link text-offwhite p-2 text-decoration-none position-relative"
            title="Compare Vehicles"
          >
            <SlidersHorizontal size={20} />
            {compareList.length > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-bronze text-graphite fw-bold" style={{ fontSize: '10px' }}>
                {compareList.length}
              </span>
            )}
          </button>

          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle light and dark theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Account / Profile */}
          <div className="position-relative d-none d-lg-block" ref={profileMenuRef}>
            <AccountButton />
            {profileMenuOpen && isAuthenticated && (
              <div
                className="position-absolute end-0 mt-2 bg-dark border border-secondary animate-fade-in"
                style={{ minWidth: '220px', zIndex: 1075 }}
              >
                <div className="p-3 border-bottom border-secondary">
                  <div className="text-offwhite fw-bold text-sm">{user?.first_name} {user?.last_name}</div>
                  <div className="text-muted text-xs">{user?.email}</div>
                </div>
                <button
                  className="btn btn-link text-offwhite w-100 text-start text-decoration-none px-3 py-2 d-flex align-items-center gap-2 text-sm"
                  style={{ borderRadius: 0 }}
                  onClick={() => { setProfileMenuOpen(false); setProfileModalOpen(true); }}
                >
                  <UserCircle2 size={16} /> My Profile
                </button>
                <button
                  className="btn btn-link text-offwhite w-100 text-start text-decoration-none px-3 py-2 d-flex align-items-center gap-2 text-sm"
                  style={{ borderRadius: 0 }}
                  onClick={handleLogout}
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
          {/* Mobile-only account icon (opens auth or jumps into the mobile menu's account row) */}
          <div className="d-lg-none">
            <AccountButton />
          </div>

          <button 
            onClick={onOpenTestDrive}
            className="btn btn-bronze d-none d-xl-inline-block py-2 px-3 text-xs"
          >
            Book a Test Drive
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="position-absolute top-100 start-0 w-100 bg-graphite border-bottom border-secondary p-4 d-lg-none shadow-2xl animate-fade-in">
          <ul className="nav flex-column gap-3">
            <li><button onClick={() => handleNavClick('models')} className="nav-link text-offwhite fs-5 text-start w-100">Models</button></li>
            <li><button onClick={() => handleNavClick('inventory')} className="nav-link text-offwhite fs-5 text-start w-100">Inventory</button></li>
            <li><button onClick={() => handleNavClick('electric')} className="nav-link text-offwhite fs-5 text-start w-100">Electric</button></li>
            <li><button onClick={() => handleNavClick('experience')} className="nav-link text-offwhite fs-5 text-start w-100">Experience</button></li>
            <li><button onClick={() => handleNavClick('about')} className="nav-link text-offwhite fs-5 text-start w-100">About</button></li>
            {isAuthenticated && (
              <>
                <li className="pt-3 border-top border-secondary">
                  <button onClick={() => { setMobileMenuOpen(false); setProfileModalOpen(true); }} className="nav-link text-offwhite fs-5 text-start w-100 d-flex align-items-center gap-2">
                    <UserCircle2 size={18} /> My Profile
                  </button>
                </li>
                <li>
                  <button onClick={handleLogout} className="nav-link text-offwhite fs-5 text-start w-100 d-flex align-items-center gap-2">
                    <LogOut size={18} /> Logout
                  </button>
                </li>
              </>
            )}
            <li className="pt-3 border-top border-secondary">
              <button onClick={() => { setMobileMenuOpen(false); onOpenTestDrive(); }} className="btn btn-bronze w-100 py-3">
                Book a Test Drive
              </button>
            </li>
          </ul>
        </div>
      )}

      {profileModalOpen && <ProfileModal onClose={() => setProfileModalOpen(false)} />}
    </nav>
  );
}