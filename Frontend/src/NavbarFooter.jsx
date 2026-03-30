import React from 'react';
import { useNavigate } from 'react-router-dom';
import BluetoothDriveIcon from '@mui/icons-material/BluetoothDrive';
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import CarRentalIcon from '@mui/icons-material/CarRental';
import PaymentsIcon from '@mui/icons-material/Payments';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import SearchIcon from '@mui/icons-material/Search';

function NavbarFooter() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const userRole = localStorage.getItem("userRole");

  const pages = [
    ...(userRole === 'Renter' ? [{ name: 'SearchBar', path: '/SearchBar', icon: <SearchIcon /> }] : []),
    ...(userRole === 'Lender' ? [{ name: 'Cars', path: '/CarList', icon: <BluetoothDriveIcon /> }] : []),
    { name: 'Booking', path: '/booking', icon: <BookOnlineIcon /> },
    ...(userRole === 'Lender' ? [{ name: 'Lending', path: '/CarForm', icon: <CarRentalIcon /> }] : []),
    ...(userRole === 'Lender' ? [{ name: 'Booking List', path: '/BookingList', icon: <FormatListNumberedIcon /> }] : []),
    ...(userRole === 'Renter' ? [{ name: 'Payment', path: '/PaymentHistory', icon: <PaymentsIcon /> }] : []),
  ];

  return (
    <>
      <style>
        {`
          .navbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: linear-gradient(135deg, #1a1a1a, #2c2c2c); /* Dark gradient for navbar */
            padding: 1.5rem 2rem;
            border-radius: 12px;
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
            margin: 1rem 1.5rem;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }

          .logo {
            font-size: 1.75rem;
            font-weight: 700;
            color: #ffffff;
            cursor: pointer;
            text-align: center;
            transition: transform 0.3s ease;
          }

          .logo:hover {
            transform: scale(1.05);
          }

          .navbar-container {
            display: flex;
            gap: 1.5rem;
            justify-content: center;
            flex-grow: 1;
          }

          .navbar-button {
            display: flex;
            align-items: center;
            color: #ffffff;
            background-color: #1976d2;
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            gap: 0.5rem;
            transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
          }

          .navbar-button:hover {
            background-color: #1565c0;
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
          }

          .navbar-button:focus {
            outline: none;
            box-shadow: 0 0 0 4px rgba(25, 118, 210, 0.25);
          }

          .navbar-button:active {
            transform: translateY(1px);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }

          .user-menu {
            display: flex;
            align-items: center;
            gap: 1rem;
          }

          .user-menu-item {
            display: flex;
            align-items: center;
            color: #ffffff;
            background-color: #444;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            gap: 0.5rem;
            transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
          }

          .user-menu-item:hover {
            background-color: #555;
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
          }

          .user-menu-item:focus {
            outline: none;
            box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.25);
          }

          .user-menu-item:active {
            transform: translateY(1px);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }

          /* Responsive Design for Mobile */
          @media (max-width: 768px) {
            .navbar {
              flex-direction: column;
              padding: 1.5rem;
              margin: 1rem;
            }

            .navbar-container {
              flex-direction: column;
              gap: 1rem;
              margin-top: 1.5rem;
            }

            .logo {
              margin-bottom: 1.5rem;
            }

            .user-menu {
              flex-direction: column;
              align-items: center;
              gap: 1rem;
              margin-top: 1.5rem;
            }

            .navbar-button,
            .user-menu-item {
              width: 100%;
              justify-content: center;
            }
          }

          @media (max-width: 480px) {
            .navbar-button,
            .user-menu-item {
              padding: 0.75rem 1rem;
              font-size: 0.95rem;
            }

            .logo {
              font-size: 1.5rem;
            }
          }
        `}
      </style>

      <div className="navbar">
        <div className="logo" onClick={() => navigate('/')}>
          <h1>Go Rentals</h1>
        </div>

        <div className="navbar-container">
          {pages.map((page) => (
            <button
              key={page.name}
              className="navbar-button"
              onClick={() => navigate(page.path)}
            >
              {page.icon} {page.name}
            </button>
          ))}
        </div>

        <div className="user-menu">
          <div onClick={() => navigate('/UserProfile')} className="user-menu-item">
            <AccountCircleIcon /> Profile
          </div>
          <div onClick={handleLogout} className="user-menu-item">
            <LogoutIcon /> Logout
          </div>
        </div>
      </div>
    </>
  );
}

export default NavbarFooter;