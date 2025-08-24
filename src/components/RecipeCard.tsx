

export interface RecipeCardProps {
  image: string;
  title: string;
  description: string;
  authorName: string;
  authorImage: string;
  date: string;
}

const RecipeCard: React.FC<RecipeCardProps> = ({
  image,
  title,
  description,
  authorName,
  authorImage,
  date,
}) => {
  return (
    <div className="w-full gap-10 bg-white  rounded-2xl h-50 overflow-hidden flex">
      {/* Image */}
      <div className="w-[290px]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover rounded-[20px]"
        />
      </div>

      {/* Content */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-black">{title}</h3>
          <p className="mt-4">{description}</p>
        </div>

        {/* Author + Date */}
        <div className="flex items-center gap-3 mt-4">
          <div className="border-r flex items-center pr-6 border-[#0000001A] gap-1.5">
            <img
              src={authorImage}
              alt={authorName}
              className="h-8 w-8 rounded-full"
            />
            <span className="font-bold ml-4">{authorName}</span>
          </div>

          <span className="text-sm text-[#00000099] font-medium">{date}</span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
