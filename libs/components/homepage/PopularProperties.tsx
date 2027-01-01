import { PropertyCarousel, type ListProps } from "./TrendProperties";
import PopularPropertyCard from "./PopularPropertyCard";

export default function PopularProperties(props: ListProps) {
  return (
    <PropertyCarousel
      {...props}
      variant="popular"
      title="Popular Properties"
      subtitle="Popularity is based on views"
      Card={PopularPropertyCard}
    />
  );
}
