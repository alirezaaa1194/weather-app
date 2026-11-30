import { createContext } from "react";
import type { cityContextType } from "./cityContext.type";

export const CityContext = createContext<cityContextType>({ selectedCity: null, setSelectedCity: () => {} });
