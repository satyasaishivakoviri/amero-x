import React, { useState, useContext, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { MdOutlineGeneratingTokens } from "react-icons/md";
import { RiMenu3Line } from "react-icons/ri";
import {
  TiSocialTwitter,
  TiSocialYoutube,
} from "react-icons/ti";
//INTERNAL IMPORT
import { CONTEXT } from "../context/index";
import { QUEST_CONTEXT } from "../context/questContext";
import { FaAward, FaFire, FaTasks, FaCalendarAlt, FaTwitter, FaInstagram, FaDiscord, FaUserCircle, FaYoutube } from "react-icons/fa";
import { FiExternalLink, FiLogOut } from "react-icons/fi";
import { IoMdClose, IoMdWallet } from "react-icons/io";

const Header = () => {
  const {
    connect,
    address,
  } = useContext(CONTEXT);
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { 
    userXP, 
    userLevel, 
    rankBadge, 
    dailyStreak, 
    questSuccessCount, 
    twitterHandle,
    connectTwitter,
    disconnectTwitter
  } = useContext(QUEST_CONTEXT);

  // Compute XP progress to next level (next level at 100 * (level + 1))
  const xpForNextLevel = (userLevel + 1) * 100;
  const xpProgress = Math.min((userXP / xpForNextLevel) * 100, 100);

  const handleLogout = async () => {
    // Web3-only: Logout just closes the panel
    setProfileOpen(false);
  };

  const handleTwitterConnect = async () => {
    if (!address) {
      alert("Please connect your wallet first.");
      return;
    }
    if (twitterHandle) {
      if (window.confirm("Disconnect X (Twitter) account?")) {
        disconnectTwitter();
      }
    } else {
      const handle = window.prompt("Enter your X (Twitter) handle (e.g. @AmeroXchain):");
      if (handle) {
        connectTwitter(handle);
      }
    }
  };

  const handleWalletConnect = async () => {
    try {
      await connect();
    } catch (err) {
      console.error("Wallet connection failed", err);
    }
  };

  // Sync wallet address to Firestore logic removed for Email Auth decommissioning
  
  const memberSinceStr = "Explorer";

  
  const headerRef = useRef(null);

  // Handle Click Outside to close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setDropdownOpen(false);
        setOffcanvasOpen(false);
        setProfileOpen(false);
      }
    };

    if (dropdownOpen || offcanvasOpen || profileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen, offcanvasOpen, profileOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setOffcanvasOpen(false);
        setProfileOpen(false);
      }
    };

    if (dropdownOpen || offcanvasOpen || profileOpen) {
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.removeEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen, offcanvasOpen, profileOpen]);
  
  const toggleOffcanvas = () => {
    setOffcanvasOpen(!offcanvasOpen);
    setDropdownOpen(false);
    setProfileOpen(false);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
    setOffcanvasOpen(false);
    setProfileOpen(false);
  };

  const toggleProfile = () => {
    setProfileOpen(!profileOpen);
    setOffcanvasOpen(false);
    setDropdownOpen(false);
  };

  const menus = [
    { name: "Home", path: "/" },
    { name: "Questboard", path: "/questboard" },
    { name: "Contribution", path: "/#contribution" },
    { name: "Feature", path: "/#feature" },
    { name: "AMX Chart", path: "/#chart" },
    { name: "FAQ", path: "/#faq" },
    { name: "Contact", path: "/#contact" },
  ];
  const router = useRouter();
  const currentPath = router.pathname;

  return (
    <header id="header" ref={headerRef}>
      <div id="sticky-header" className="menu-area transparent-header luxury-header">
        <div className="container custom-container">
          <div className="row">
            <div className="col-12">
              <div className="menu-wrap">
                <nav className="menu-nav">

                  <div className="logo brand-wrap">
                    <a href="/" className="brand-link">
                      <img src="/amerox-logo.png" alt="AMERO X" className="brand-logo" />
                      <img src="/ameroxnewlogo.png" alt="AMERO X" className="brand-text-logo" style={{ height: '70px', width: 'auto' }} />
                    </a>
                  </div>

                  <div className="navbar-wrap d-none d-lg-flex custom-scrollbar" style={{ overflowX: 'auto', whiteSpace: 'nowrap', msOverflowStyle: 'none', scrollbarWidth: 'none', paddingBottom: '5px' }}>
                    <ul className="navigation luxury-nav" style={{ display: 'flex', flexWrap: 'nowrap' }}>
                      {menus.map((menu, index) => (
                        <li
                          className={currentPath === menu.path ? "active" : ""}
                          key={index}
                          style={{ flexShrink: 0 }}
                        >
                          <a href={`${menu.path}`} className="section-link luxury-link">
                            {menu.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mobile Dropdown Trigger - Hidden - Using Hamburger instead */}
                  {/* <div className="mobile-dropdown-trigger d-lg-none">
                    <button 
                      className={`dropdown-toggle-btn ${dropdownOpen ? 'active' : ''}`}
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                      Menu <RiMenu3Line style={{ marginLeft: '5px' }} />
                    </button>
                  </div> */}

                    <div className="header-action">
                      <ul className="list-wrap" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {address ? (
                          <>
                            <li className="d-none d-lg-flex">
                              <button onClick={handleWalletConnect} className="navbar-pill-btn">
                                Airdrop
                                <MdOutlineGeneratingTokens style={{ fontSize: '18px' }} />
                              </button>
                            </li>
                            <li className="d-none d-lg-flex">
                              <div 
                                onClick={toggleProfile} 
                                className="navbar-circle-btn profile"
                              >
                                {address.substring(2, 3).toUpperCase()}
                              </div>
                            </li>
                          </>
                        ) : (
                          <li className="d-none d-lg-flex">
                            <button onClick={handleWalletConnect} className="navbar-pill-btn">
                              Connect
                              <MdOutlineGeneratingTokens style={{ fontSize: '18px' }} />
                            </button>
                          </li>
                        )}
                        {/* Generic Side Panel Trigger - Always Visible on Desktop */}
                        <li className="offcanvas-menu d-none d-lg-block">
                          <div className="navbar-circle-btn menu" onClick={toggleOffcanvas}>
                            <RiMenu3Line style={{ fontSize: '20px' }} />
                          </div>
                        </li>
                      </ul>
                    </div>

                  <div className="mobile-nav-toggler luxury-icon d-lg-none" onClick={toggleOffcanvas} style={{ marginLeft: '15px', cursor: 'pointer' }}>
                    <i className={offcanvasOpen ? 'active-icon' : ''}>
                      {offcanvasOpen ? <IoMdClose /> : <RiMenu3Line />}
                    </i>
                  </div>
                </nav>

                {/* Mobile Dropdown Menu */}
                <div 
                  className={`mobile-nav-dropdown glass-card d-lg-none ${dropdownOpen ? 'open' : ''}`}
                  style={{ display: dropdownOpen ? 'block' : 'none', position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 99 }}
                >
                  <ul className="dropdown-navigation">
                    {menus.map((menu, index) => (
                      <li key={index} className={currentPath === menu.path ? "active" : ""}>
                        <a 
                          href={menu.path} 
                          className="dropdown-link"
                          onClick={() => setDropdownOpen(false)}
                        >
                          {menu.name}
                        </a>
                      </li>
                    ))}
                    {address && (
                      <>
                        <li className={currentPath === "/airdrop" ? "active" : ""}>
                          <a 
                            href="/airdrop" 
                            className="dropdown-link"
                            onClick={() => setDropdownOpen(false)}
                          >
                            Airdrop
                          </a>
                        </li>
                        <li>
                          <a 
                            href="#" 
                            className="dropdown-link"
                            onClick={(e) => {
                              e.preventDefault();
                              toggleProfile();
                            }}
                          >
                            Profile
                          </a>
                        </li>
                      </>
                    )}
                  </ul>
                </div>

                {/* Unified Backdrop Overlay */}
                <div 
                  className={`nav-backdrop ${(dropdownOpen || offcanvasOpen || profileOpen) ? 'active' : ''}`} 
                  onClick={() => {
                    setDropdownOpen(false);
                    setOffcanvasOpen(false);
                    setProfileOpen(false);
                  }}
                />
              </div>

              {/* Removed redundant .mobile-menu to avoid conflicts */}
            </div>
          </div>
        </div>
      </div>

      {/* Side Panel (Restored Info) */}
      <div className={`extra-info glass-card ${offcanvasOpen ? 'active' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', marginBottom: '20px' }}>
          <button className="quest-modal-close" onClick={() => setOffcanvasOpen(false)}>
            <IoMdClose />
          </button>
        </div>

        <div className="logo-side mb-30 brand-wrap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <Link href="/" className="brand-link" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <img src="/amerox-logo.png" alt="AMERO X" className="brand-logo" style={{ width: '60px', marginBottom: '10px' }} />
            <img src="/ameroxnewlogo.png" alt="AMERO X" className="brand-text-logo" style={{ height: '40px', width: 'auto' }} />
          </Link>
        </div>

        <div className="side-info-content">
          <div className="side-info-item mb-30 border-top-styling">
            <h4 className="side-panel-label">Office Address</h4>
            <p className="side-panel-info">
              71-75 Shelton Street, Covent Garden <br />
              London, United Kingdom
            </p>
          </div>

          <div className="side-info-item mb-30">
            <h4 className="side-panel-label">Phone Number</h4>
            <p className="side-panel-info">+447438677745</p>
          </div>

          <div className="side-info-item mb-30">
            <h4 className="side-panel-label">Email Address</h4>
            <p className="side-panel-info">support@amerox.io</p>
            <p className="side-panel-info">contact@amerox.io</p>
          </div>
        </div>

        <div className="social-icon-right mt-30" style={{ display: 'flex', gap: '20px' }}>
          <a href="https://www.youtube.com/@Ameroxsocials" target="_blank" rel="noreferrer" className="luxury-icon-social"><FaYoutube /></a>
          <a href="https://www.instagram.com/amerox_official/" target="_blank" rel="noreferrer" className="luxury-icon-social"><FaInstagram /></a>
          <a href="https://discord.gg/AD4kkTMuJw" target="_blank" rel="noreferrer" className="luxury-icon-social"><FaDiscord /></a>
          <a href="https://x.com/AmeroXchain" target="_blank" rel="noreferrer" className="luxury-icon-social"><FaTwitter /></a>
        </div>
      </div>

      {/* Profile Panel */}
      <div 
        className={`extra-info glass-card profile-panel ${profileOpen ? 'active' : ''}`} 
        style={{ 
          width: '380px', 
          display: 'flex', 
          flexDirection: 'column',
          background: 'rgba(10, 10, 10, 0.85)',
          backdropFilter: 'blur(15px)',
          borderLeft: '1px solid rgba(212, 175, 55, 0.2)',
          boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
          padding: '25px'
        }}
      >
        {/* Close Button */}
        <div style={{ alignSelf: 'flex-end', zIndex: 10, marginBottom: '15px' }}>
          <button className="quest-modal-close" onClick={() => setProfileOpen(false)}>
            <IoMdClose />
          </button>
        </div>

        {/* User Info Header */}
        <div className="profile-header mb-30" style={{ textAlign: 'center' }}>
          <div className="avatar-section" style={{ position: 'relative', display: 'inline-block', marginBottom: '15px' }}>
            <div 
              className="avatar-circle" 
              style={{ 
                width: '90px', height: '90px', borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.3), rgba(212, 175, 55, 0.1))',
                border: '2px solid #d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '40px', color: '#d4af37', boxShadow: '0 0 25px rgba(212, 175, 55, 0.2)'
              }}
            >
              {address ? address.substring(2, 3).toUpperCase() : <FaUserCircle />}
            </div>
            {/* Level Badge */}
            <div style={{
              position: 'absolute', bottom: '-10px', right: '-10px',
              background: '#d4af37', color: '#000', borderRadius: '50%',
              width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 'bold', fontSize: '14px', border: '3px solid #1a1a1a', boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
            }}>
              {userLevel}
            </div>
          </div>
          
          <h3 style={{ color: '#fff', fontSize: '18px', fontWeight: 'bold', marginBottom: '2px', wordBreak: 'break-all' }}>
            {address ? `${address.substring(0, 8)}...${address.substring(address.length - 8)}` : 'Explorer'}
          </h3>
          
          <div style={{ 
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.2)', 
            padding: '4px 12px', borderRadius: '20px', color: '#d4af37', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase'
          }}>
            {rankBadge?.icon} {rankBadge?.tier} {rankBadge?.title}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="profile-content custom-scrollbar" style={{ flex: 1, overflowY: 'auto', paddingRight: '5px' }}>
          
          {/* Leveling Box */}
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '18px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 'bold' }}>LVL {userLevel}</span>
              <span style={{ color: 'rgba(255,255,255,0.6)' }}>{userXP} / {xpForNextLevel} XP</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ width: `${xpProgress}%`, height: '100%', background: 'linear-gradient(90deg, #d4af37, #f1c40f)', boxShadow: '0 0 10px rgba(212, 175, 55, 0.3)' }} />
            </div>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', marginTop: '8px', textAlign: 'center' }}>
              {xpForNextLevel - userXP} XP to reach Level {userLevel + 1}
            </p>
          </div>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.04)', textAlign: 'center' }}>
              <FaTasks style={{ color: '#3498db', fontSize: '18px', marginBottom: '8px' }} />
              <div style={{ color: '#fff', fontSize: '18px', fontWeight: 'bold' }}>{questSuccessCount}</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Quests Done</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.04)', textAlign: 'center' }}>
              <FaFire style={{ color: '#e67e22', fontSize: '18px', marginBottom: '8px' }} />
              <div style={{ color: '#fff', fontSize: '18px', fontWeight: 'bold' }}>{dailyStreak}</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Day Streak</div>
            </div>
          </div>

          {/* Account Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            <div 
              style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '12px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer', transition: 'all 0.3s ease' }}
              onClick={handleTwitterConnect}
              onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)'; }}
            >
              <span style={{ color: '#1da1f2', fontSize: '18px' }}><FaTwitter /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>X (Twitter)</div>
                <div style={{ color: '#fff', fontSize: '13px' }}>{twitterHandle || 'Not Connected'}</div>
              </div>
              {twitterHandle && <a href={`https://x.com/${twitterHandle.replace('@','')}`} target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.3)' }} onClick={(e) => e.stopPropagation()}><FiExternalLink /></a>}
            </div>

            <div 
              style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '12px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer', transition: 'all 0.3s ease' }}
              onClick={handleWalletConnect}
              onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)'; }}
            >
              <span style={{ color: '#d4af37', fontSize: '18px' }}><IoMdWallet /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Wallet</div>
                <div style={{ color: '#fff', fontSize: '13px', fontFamily: 'monospace' }}>
                   {address ? `${address.substring(0, 6)}...${address.substring(address.length - 4)}` : 'No Wallet Linked'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '12px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.04)' }}>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '18px' }}><FaCalendarAlt /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Member Since</div>
                <div style={{ color: '#fff', fontSize: '13px' }}>{memberSinceStr}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="profile-footer pt-20" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button 
            onClick={() => {
              handleLogout();
              setProfileOpen(false);
            }} 
            style={{ 
              width: '100%', padding: '14px', borderRadius: '14px', 
              background: 'rgba(255, 71, 87, 0.1)', border: '1px solid rgba(255, 71, 87, 0.2)', 
              color: '#ff4757', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              transition: 'all 0.3s ease', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255, 71, 87, 0.15)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255, 71, 87, 0.1)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <FiLogOut /> Sign Out Account
          </button>
        </div>
      </div>

    </header>
  );
};

export default Header;
