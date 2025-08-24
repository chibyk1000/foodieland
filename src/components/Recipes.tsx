
import RecipeCard from "./RecipeCard";
import { miniRecipes, recipes } from "@/utils/data";
import MiniRecipeCard from "./MiniRecipesCard";
import Ads from "./Ads";

const Recipes = () => {
  return (
    <section className="w-[90%] mx-auto mt-20">
      <div className="flex gap-x-10">
        <div className="flex-1 space-y-8 ">
          {recipes.map((recipe, idx) => (
            <RecipeCard key={idx} {...recipe} />
          ))}
        </div>
        <div className="w-full max-w-[400px]">
          <h2 className="font-semibold text-[2rem] ">Tasty Recipes</h2>
          <div className="mt-8 space-y-6">
            {miniRecipes.map((recipe, idx) => (
              <MiniRecipeCard key={idx} {...recipe} />
            ))}

            <Ads/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recipes;
