export type AppLanguageType = "fa" | "en";
export type AppDirectionType = "rtl" | "ltr";

export type UserType = { username: string };

export interface CityType {
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
  local_names: Record<string, string>;
}
