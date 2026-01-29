import React, { createContext, useContext, useState } from "react";

type Recipe = {
  _id: string;
  name: string;
  image: string;
  cuisine: string;
  rating: number;
};

type FavoritesContextType = {
  favorites: Recipe[];
  addToFavorites: (recipe: Recipe) => void;
  removeFromFavorites: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
  const [favorites, setFavorites] = useState<Recipe[]>([]);

  const addToFavorites = (recipe: Recipe) => {
    setFavorites((prev) => {
      const alreadyExists = prev.find((item) => item._id === recipe._id);
      if (alreadyExists) return prev;
      return [...prev, recipe];
    });
  };

  const removeFromFavorites = (id: string) => {
    setFavorites((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addToFavorites, removeFromFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }
  return context;
};
