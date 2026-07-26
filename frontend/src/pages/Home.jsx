import React, { useContext } from "react";

import { AuthContext } from "../context/AuthContext";
import CommonHome from "../components/Home/CommonHome";

const Home = () => {
  const { user } = useContext(AuthContext);
  return <>{user && <CommonHome />}</>;
};

export default Home;
