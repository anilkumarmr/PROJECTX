import { useContext, Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar"
import SideNav from "./SideNav";

import { AuthContext } from "../../contexts/authContext"

function UserLayout() {
  const { user } = useContext(AuthContext)
  return (
    <>
      <Navbar user={user} />
      <SideNav />
      <main style={{ marginTop: '75px', marginLeft: '220px' }}>
        <Suspense fallback={<p>Loading....</p>}>
          <Outlet />
        </Suspense>
      </main>

    </>

  );

}

export default UserLayout;
