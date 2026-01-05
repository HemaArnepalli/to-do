// import React from 'react'
// import { NavLink } from 'react-router-dom'
// function Header() {
  
//   return (
//     <div>
//        <ul className="nav justify-content-center ">

//         <li className="nav-item">
//           <NavLink className="nav-link" to="">Login</NavLink>
//         </li>
//         <li className="nav-item">
//           <NavLink className="nav-link" to="register">Register</NavLink>
//         </li>
//        </ul>
//     </div>
//   )
// }

// export default Header
import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { loginContextObj } from "../../contexts/LoginContext";
import { BiLogIn } from "react-icons/bi";
function Header() {
  const { loginStatus, userLogout,currentUser } = useContext(loginContextObj);

  return (
    <div>
      <ul className="nav justify-content-center">
        {loginStatus === false ? (
          <>
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                <BiLogIn /> Login
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/register">
                Register
              </NavLink>
            </li>
          </>
        ) : (
          <>
            <li className="nav-item">
              <NavLink className="nav-link" to="/user-profile">
                Profile
              </NavLink>
            </li>

            <li className="nav-item">
              {/* logout button */}
              <button
                className="btn btn-link nav-link"
                onClick={userLogout}
                style={{ cursor: "pointer" }}
              >
                Logout
                <span className='fs-2'>{currentUser.email}</span>
              </button>

            </li>
          </>
        )}
      </ul>
    </div>
  );
}

export default Header;
