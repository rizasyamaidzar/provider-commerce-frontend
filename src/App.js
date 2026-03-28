import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import Dashboard from "./components/Dashboard";
import Packages from "./components/Packages";
import PackagePayment from "./components/PackagePayment";
import History from "./components/History";
import Profile from "./components/Profile";
import Topup from "./components/Topup";
import Navbar from "./components/Navbar";

const theme = createTheme();

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [currentUser, setCurrentUser] = React.useState(null);

  React.useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (loggedIn && user) {
      setIsLoggedIn(true);
      setCurrentUser(user);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const protectedCustomerPage = (component) => {
    if (!isLoggedIn || !currentUser) {
      return <Navigate to="/" replace />;
    }

    if (currentUser.role === "Admin") {
      return <Navigate to="/admin" replace />;
    }

    return (
      <>
        <Navbar currentUser={currentUser} onLogout={handleLogout} />
        {component}
      </>
    );
  };

  const protectedAdminPage = (component) => {
    if (!isLoggedIn || !currentUser) {
      return <Navigate to="/" replace />;
    }

    if (currentUser.role !== "Admin") {
      return <Navigate to="/beranda" replace />;
    }

    return component;
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn && currentUser ? (
                <Navigate
                  to={currentUser.role === "Admin" ? "/admin" : "/beranda"}
                  replace
                />
              ) : (
                <Login
                  setIsLoggedIn={setIsLoggedIn}
                  setCurrentUser={setCurrentUser}
                />
              )
            }
          />
          <Route
            path="/beranda"
            element={
              protectedCustomerPage(
                <Dashboard currentUser={currentUser} />,
              )
            }
          />
          <Route
            path="/packages"
            element={
              protectedCustomerPage(
                <Packages />,
              )
            }
          />
          <Route
            path="/packages/:packageId/payment"
            element={
              protectedCustomerPage(
                <PackagePayment
                  currentUser={currentUser}
                  setCurrentUser={setCurrentUser}
                />,
              )
            }
          />
          <Route
            path="/history"
            element={protectedCustomerPage(<History currentUser={currentUser} />)}
          />
          <Route
            path="/profile"
            element={protectedCustomerPage(<Profile currentUser={currentUser} />)}
          />
          <Route
            path="/topup"
            element={
              protectedCustomerPage(
                <Topup
                  currentUser={currentUser}
                  setCurrentUser={setCurrentUser}
                />,
              )
            }
          />
          <Route
            path="/admin"
            element={
              protectedAdminPage(
                <AdminDashboard currentUser={currentUser} onLogout={handleLogout} />,
              )
            }
          />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route
            path="*"
            element={
              <Navigate
                to={isLoggedIn ? (currentUser?.role === "Admin" ? "/admin" : "/beranda") : "/"}
                replace
              />
            }
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
