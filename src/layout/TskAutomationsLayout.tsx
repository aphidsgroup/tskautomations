import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const TskAutomationsLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default TskAutomationsLayout;
