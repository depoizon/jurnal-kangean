import { destinations } from "./destinations";
import { culinary } from "./culinary";
import { services } from "./services";
import { culture } from "./culture";

export const islandLocations = [...destinations, ...culinary, ...services, ...culture];
