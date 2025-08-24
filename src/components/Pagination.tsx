

const Pagination = () => {
  const pages = [1, 2, 3, 4, 5];
  const currentPage = 1;

  return (
    <div className="flex gap-2 justify-center mt-20">
      {pages.map((page) => (
        <button
          key={page}
          className={`w-16 h-16 rounded-2xl border  flex items-center justify-center text-lg font-bold
            ${
              currentPage === page
                ? "bg-black text-white"
                : "bg-white text-black border-[#0000001A] hover:bg-gray-100"
            }`}
        >
          {page}
        </button>
      ))}

      {/* Dots */}
      <div className="w-16 h-16 rounded-2xl border border-[#0000001A] flex items-center justify-center text-lg  font-bold bg-white">
        ...
      </div>

      {/* Next button */}
      <button className="w-16 h-16 rounded-2xl border border-[#0000001A] flex items-center justify-center text-sm font-bold bg-white hover:bg-gray-100">
       )
      </button>
    </div>
  );
};

export default Pagination;
