import { Button } from "./ui/button";
import { Input } from "./ui/input";

const Mail = () => {
  return (
    <div className="bg-[#E7F9FD] w-[90%] mx-auto mt-[10.5rem] rounded-[3.75rem] h-[27.625rem] relative overflow-hidden grid place-content-center">
      <div className="relative z-10">
        <h2 className="font-semibold text-5xl text-center">
          Deliciousness to your inbox
        </h2>

        <article className="max-w-[38.75rem] mx-auto">
          <p className="text-[#00000099] text-center">
            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqut enim ad minim{" "}
          </p>
        </article>

        <div className="border border-[#0000001A] mt-20 rounded-3xl px-2 py-2 flex bg-white items-center max-w-[30rem] mx-auto">
          <Input
            placeholder="Your email address..."
            className="border-none w-full shadow-none focus:border-none focus-visible:border-0 focus-visible:border-none outline-none h-full flex-1 focus-visible:ring-0"
          />
          <Button className="bg-black w-40 h-[3.75rem] text-white text-[0.875rem] rounded-2xl">
            Subscribe
          </Button>
        </div>
      </div>

      <img
        src="/img.png"
        alt=""
        className="absolute top-[9rem] transform [rotate:30deg] -left-[6.5rem] w-[25.625rem] h-[25rem]"
      />

      <img
        src="/img3.png"
        alt=""
        className="absolute w-[4.1875rem] h-[5.6875rem] transform [rotate:-30deg] right-[20%] top-[15.5625rem]"
      />

      <img
        src="/img2.png"
        alt=""
        className="absolute size-[22.1875rem] -right-[7.5rem] -bottom-[9rem]"
      />
    </div>
  );
};

export default Mail;
