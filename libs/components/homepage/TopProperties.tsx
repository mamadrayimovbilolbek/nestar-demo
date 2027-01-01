import { PropertyCarousel, type ListProps } from "./TrendProperties";
import TopPropertyCard from "./TopPropertyCard";

export default function TopProperties(props: ListProps) {
  return (
    <PropertyCarousel
      {...props}
      variant="top"
      title="Top Properties"
      subtitle="Check out our Top Properties"
      Card={TopPropertyCard}
    />
  );
}
