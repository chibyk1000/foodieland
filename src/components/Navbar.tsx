import { FaFacebookF } from "react-icons/fa";
import { FaTwitter, FaInstagram } from "react-icons/fa6";
const Navbar = () => {
  const links = ["Home", "Recipes", "Blog", "Contact", "About us"];
  return (
    <header className="h-[110px] flex items-center border-b border-[#0000001A]">
      <nav className="w-[90%] flex  items-center mx-auto justify-between">
        <a href="" className="font-lobster text-2xl">
          Foodieland<span className="text-[#ff7426]">.</span>
        </a>
        <div className="w-4/10 flex gap-20">
          <ul className="flex  justify-between flex-1">
            {links.map((link) => {
              return <li className="font-medium text-black">{link}</li>;
            })}
          </ul>
        </div>
      
        <div className="flex items-center max-w-[134px] justify-between w-full">
          <FaFacebookF size={20} />
          <FaTwitter size={20} />
          <FaInstagram size={20} />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
