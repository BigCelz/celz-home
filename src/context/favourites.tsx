import { properties } from "@/app/(tabs)/data";
import { createContext, ReactNode, useContext, useState } from "react";

type FavouritesContextType = {
  favourites: string[];
  toggleFavourite: (id: string) => void;
};

const FavouritesContext = createContext<FavouritesContextType | null>(null);

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [favourites, setFavourites] = useState<string[]>(() =>
    properties.filter((p) => p.favourited).map((p) => p.id),
  );

  const toggleFavourite = (id: string) => {
    setFavourites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <FavouritesContext.Provider value={{ favourites, toggleFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) throw new Error("useFavourites must be used inside FavouritesProvider");
  return context;
}