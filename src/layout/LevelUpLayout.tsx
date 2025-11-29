import { Outlet } from "react-router-dom";
import NavBar from "../components/levelup/NavBar";

const LevelUpLayout = () => {
  return (
    <>
      <NavBar />

      <Outlet />
    </>
  );
};

export default LevelUpLayout;
