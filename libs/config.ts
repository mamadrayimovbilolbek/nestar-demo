export const propertySquare = Array.from({ length: 21 }, (_, i) => i * 25);
export const locations = ["SEOUL", "BUSAN", "DAEGU"];
export const types = ["APARTMENT", "HOUSE", "VILLA"];

export const listings = Array.from({ length: 30 }, (_, i) => {
  const city = locations[(i + 1) % 3];
  const type = types[Math.floor(i / 3) % 3];
  return {
    id: 30 - i, city, type,
    title: ["Kingstone Apartments", "Garden House", "Hilltop Villa"][types.indexOf(type)],
    address: city[0] + city.slice(1).toLowerCase() + ", City Center 200 - " + (i + 5),
    price: 250000 - ((i * 7) % 30) * 5000,
    rooms: 7 - (i % 7), beds: 1 + ((i + 1) % 5),
    area: 170 - ((i * 13) % 125),
    options: i % 3 === 0 ? ["Rent", "Barter"] : [i % 2 ? "Rent" : "Barter"],
    image: type === "APARTMENT" ? "/img/banner/header1.svg" : "/img/banner/types/" + type.toLowerCase() + ".webp",
  };
});
export type Listing = typeof listings[number];
