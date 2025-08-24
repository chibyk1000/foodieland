

const Ads = () => {
  return (
    <div className="w-full h-[434px] ads relative grid place-content-center">
      <img
        src="/star.svg"
        alt="sdf"
        className="absolute top-0 left-0 w-full h-full "
      />
      <div className="w-43 mx-auto z-10 relative ">
        <p className="text-white text-2xl text-center font-lobster font-light">
          Don’t forget to eat healthy food
        </p>
       
        <img src="/ads.png" alt="" className="w-[200px] h-[236px] object-cover" />
        <p className="text-[#FFFFFF99] text-sm font-medium text-center">
          www.foodieland.com
        </p>
      </div>
    </div>
  );
}

export default Ads