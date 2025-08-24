import { Button } from "./ui/button";
import { Input } from "./ui/input";


const Hero = () => {
  return (
    <div className="">
      <div className="mt-[90px] w-[840px] mx-auto">
        <h3 className="text-center text-[4rem] font-bold">Blog & Article</h3>
        <p className="text-center mt-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore
        </p>
        
        <div className="border border-[#0000001A] mt-20 rounded-3xl px-2 py-4 flex items-center">
                  <Input placeholder="Search article, news or recipe..." className="border-none w-full shadow-none focus:border-none focus-visible:border-0 focus-visible:border-none outline-none  h-full flex-1 focus-visible:ring-0 " />
                  <Button className="bg-black w-40 h-[60px] text-white text-[14px] rounded-2xl"> Search </Button>
        </div>
      </div>
    </div>
  );
}

export default Hero