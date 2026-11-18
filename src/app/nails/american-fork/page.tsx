import CityPage from "@/components/CityPage";
import { getCity } from "@/content/cities";
import { cityMetadata } from "@/lib/metadata";

const city = getCity("american-fork");

export const metadata = cityMetadata(city);

export default function Page() {
  return <CityPage city={city} />;
}
