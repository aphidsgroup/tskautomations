import { Link } from "react-router-dom";
import brochure from "/brochure_logo.png";
const NavBar = () => {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
        <div className="bg-transparent p-5 flex justify-end items-center">
          <Link
            to="/level_up.pdf"
            download="LevelUp-Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white flex flex-col items-center gap-1 cursor-pointer w-10 h-10 rounded-full"
            // Remove 'hidden' and 'lg:flex' to ensure visibility
          >
            {/* <Book className="w-5 h-5 text-black" /> */}
            <img src={brochure} alt="Brochure Portfolio" />
            <span className="text-xs">Portfolio</span>
          </Link>
        </div>
      </header>
    </>
  );
};

export default NavBar;
