import type { MiniRecipeCardProps } from "@/components/MiniRecipesCard";
import type { RecipeCardProps } from "@/components/RecipeCard";

// sample data (6 items)
export const recipes: RecipeCardProps[] = [
  {
    image: "/food.png",
    title: "Crochet Projects for Noodle Lovers",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim.",
    authorName: "Wade Warren",
    authorImage: "https://randomuser.me/api/portraits/men/32.jpg",
    date: "12 November 2021",
  },
  {
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "10 Cozy Soup Recipes",
    description:
      "Warm up this season with these comforting soup recipes packed with flavor.",
    authorName: "Jane Cooper",
    authorImage: "https://randomuser.me/api/portraits/women/44.jpg",
    date: "20 August 2023",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
    title: "Street Food Adventures",
    description:
      "Discover the world’s best street foods and hidden gems loved by locals.",
    authorName: "Cody Fisher",
    authorImage: "https://randomuser.me/api/portraits/men/56.jpg",
    date: "5 July 2022",
  },
  {
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    title: "Healthy Breakfast Ideas",
    description:
      "Kickstart your day with these nutritious and delicious breakfast recipes.",
    authorName: "Brooklyn Simmons",
    authorImage: "https://randomuser.me/api/portraits/women/68.jpg",
    date: "15 March 2023",
  },
  {
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    title: "Ultimate Pasta Dishes",
    description:
      "From creamy Alfredo to zesty marinara, explore pasta recipes for all tastes.",
    authorName: "Robert Fox",
    authorImage: "https://randomuser.me/api/portraits/men/22.jpg",
    date: "9 September 2021",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1698867575634-d39ef95fa6a7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Vegan Desserts You’ll Love",
    description:
      "Indulge in sweet treats made entirely plant-based without sacrificing flavor.",
    authorName: "Kristin Watson",
    authorImage: "https://randomuser.me/api/portraits/women/12.jpg",
    date: "2 February 2024",
  },
];



// sample data (3 items)
export const miniRecipes: MiniRecipeCardProps[] = [
  {
    image: "/food2.png",
    title: "Chicken Meatballs with Cream Cheese",
    author: "Andreas Paula",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
    title: "Spicy Vegan Curry Bowl",
    author: "Jane Doe",
  },
  {
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    title: "Healthy Avocado Toast",
    author: "Michael Smith",
  },
];
