
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
      const links = ["Home", "Recipes", "Blog", "Contact", "About us"];
  return (
    <footer className="w-[90%] mx-auto ">
      <nav className=" flex  items-center justify-between border-b border-[#0000001A] py-12">
        <div>
          <a href="" className="font-lobster text-2xl">
            Foodieland<span className="text-[#ff7426]">.</span>
          </a>
          <p className="text-[#00000099] mt-4 ">
            Lorem ipsum dolor sit amet, consectetuipisicing elit,{" "}
          </p>
        </div>
        <div className="w-full max-w-[400px] flex gap-20">
          <ul className="flex  justify-between flex-1">
            {links.map((link) => {
              return <li className="font-medium text-black">{link}</li>;
            })}
          </ul>
        </div>
      </nav>

      <div className='flex my-12'>
        <div className='flex-1 '>
          <p className="font-sans text-center">
            © 2020 Flowbase. Powered by{" "}
            <span className="text-[#ff7426]">Webflow</span>{" "}
          </p>
        </div>
        <div className="flex items-center max-w-[134px] justify-between w-full">
          <FaFacebookF size={20} />
          <FaTwitter size={20} />
          <FaInstagram size={20} />
        </div>
      </div>
    </footer>
  );
}

export default Footer