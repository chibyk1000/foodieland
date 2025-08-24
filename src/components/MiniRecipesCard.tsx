

export interface MiniRecipeCardProps {
  image: string;
  title: string;
  author: string;
}

const MiniRecipeCard: React.FC<MiniRecipeCardProps> = ({
  image,
  title,
  author,
}) => {
  return (
    <div className="flex gap-6 items-center ">
      <div className="w-45 h-30">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover rounded-[20px]"
        />
      </div>
      <div className="space-y-4 flex-1">
        <h3 className="text-black text-xl leading-7 font-semibold">{title}</h3>
        <p className="text-[#00000099] font-medium text-sm">By {author}</p>
      </div>
    </div>
  );
};

export default MiniRecipeCard;
