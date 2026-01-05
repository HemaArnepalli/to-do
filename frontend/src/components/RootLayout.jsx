// src/components/RootLayout.jsx
import Header from "./Header";
import {Outlet} from 'react-router-dom'

function RootLayout({ children }) {
  return (
    <div>
      <Header />
      <div className="container mt-4">
        <Outlet />
      </div>
    </div>
  );
}

export default RootLayout;
