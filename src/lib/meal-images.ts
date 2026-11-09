/**
 * src/lib/meal-images.ts
 *
 * Authoritative mapping of Square Catalog meal item IDs to high-resolution,
 * watermark-free authentic Nigerian dish photography served from /public/images/meals/.
 *
 * Ensures that:
 * 1. Low-resolution Square thumbnails (e.g. Egusi 225x225, Native Rice 192x262) are upgraded.
 * 2. Third-party blogger watermarks (e.g. Sisi Jemimah, Baker's Spice) on legacy Square images are replaced.
 * 3. All 22 Square Catalog items that had no uploaded Square image receive crystal-clear dish photography.
 */

export const CURATED_SQUARE_MEAL_IMAGES: Record<string, string> = {
  // 1-17: Core Takeout & Mains
  V5G7NGZEUXM24SUEKWDPMKLD: "/images/meals/egusi-soup.jpg", // Egusi
  RHQAQ32S7ACK2EXLMC2YK74C: "/images/meals/smokey-jollof-combo.jpg", // Smokey Jollof Rice Combo
  A4FZQA2FIRCDRT2EEGLES465: "/images/meals/ekuru.jpg", // Ekuru
  YXJNV5D2DKHHYPAQ7OUO7YUD: "/images/meals/ewa-agoyin.jpg", // Ewa Agoyin, Plantain & Fish
  IBW5S3JAWAWL67KM7JFBYR5O: "/images/meals/fried-yam-mackerel.jpg", // Fried Yam & Fried Mackerel sauce
  IKHJTAN3EZD35FHAFMLTKA6X: "/images/meals/efo-riro.jpg", // Efo Riro
  OI2NOKADM5C7E7B7PX2VQPMC: "/images/meals/seafood-okro.jpg", // Seafood okro
  "6UYIOVOBDHNKKOLTK7IHVJ2Q": "/images/meals/bitterleaf-soup.jpg", // Bitterleaf Soup
  S4WM34I5EKFQPN7LNOSQC3IO: "/images/meals/ila-alasepo.jpg", // Ila Alasepo ( Mixed Okro Soup)
  S4UREUJSMMEMUPZYQQO7S6LL: "/images/meals/ogbono-soup.jpg", // Ogbono soup ( Mango Seed Soup)
  DUR5H2EEZKKQ6WIWJKCKISSD: "/images/meals/asun-goat-meat.jpg", // Asun (Smoked and Spicy Goat meat )
  AK7P2JFYIORMSNRMLPKC2RFD: "/images/meals/peppered-snail.jpg", // Peppered Snail (3pcs)
  "2OZQGV23MAIRHU7FVM7WULEE": "/images/meals/white-rice-ayamase.jpg", // White Rice & Ayamase, Plantain and boiled egg
  "4JN2OXSTDRLWBCJZP3SLVPKM": "/images/meals/spaghetti-deluxe.jpg", // Spaghetti Deluxe
  I2JI4FGEQ5WZR4GYJZOMJ5LT: "/images/meals/oha-soup.jpg", // Oha soup (African Rosewood Plant Soup)
  GCTSNFYCJS4U4K6QTKAVDJ4E: "/images/meals/edikang-ikong.jpg", // Edikang Ikong
  "53AECG25J66G5GF4NDANUW4J": "/images/meals/bean-porridge-plantain.jpg", // Bean Porridge & Plantain
  QVBG6GYJSVH6IBU5NT6T5NHJ: "/images/meals/banga-soup-catfish.jpg", // Banga Soup with Catfish

  // 18-42: Catering Experience & Additional Mains
  UGMJLGENK64TX4QDBS2T6TQ7: "/images/meals/party-jollof-rice.jpg", // Party-Style Nigerian Jollof Rice
  N75WDUECJC7SOE2UFSADAWHS: "/images/meals/egusi-soup.jpg", // Egusi Soup – Nigerian Melon Seed Stew
  ELBIMYZG6C3DBB2MKPGKNRTR: "/images/meals/ayamase-sauce.jpg", // Ayamase Sauce
  ATWQP43WRRG4TZBDE46VVS2L: "/images/meals/nigerian-fried-rice.jpg", // Nigerian Fried Rice – Party Style
  IV3XDRXKGK4AG6TEMEFYKGYI: "/images/meals/efo-riro-catering.jpg", // Efo -Riro - Signature Nigerian Spinach Stew
  N7QTWRNUOMEPHSA4T7ABNV4F: "/images/meals/ofada-sauce.jpg", // Ofada sauce - Signature Ofada Pepper Sauce
  "2ROJTYCC2HJVREOP5O666JTO": "/images/meals/boiled-white-rice.jpg", // Boiled White Rice
  R2OFC2JUKUK6Z5BRHH2SKEED: "/images/meals/fried-plantain.jpg", // Fried plantain - Golden Fried Sweet Plantain
  BV7C3FXD4SWOFONQ3OUY7TZD: "/images/meals/peppered-chicken.jpg", // Nigerian Peppered Chicken
  R6OSFFRXLEYQ2KNBHHM2ZZD3: "/images/meals/stewed-croaker-fish.jpg", // Stewed Croaker Fish - Nigerian Pepper Stewed Croaker Fish
  VS5VIZ6UMKTUA7ICJR2TYUMQ: "/images/meals/chafing-dishes.jpg", // Chaffing Dishes
  Y7JICMJGDKXA6F7EYLXGDPVE: "/images/meals/chafing-dishes.jpg", // Prepared food and beverage
  GHO2GB246Q66CDGYVYF4I6V6: "/images/meals/goat-meat-peppersoup.jpg", // Spicy Goat Meat Peppersoup .
  "4XGCU4LXH53X5K4QHDME7K5T": "/images/meals/ofada-rice.jpg", // Authentic Ofada Sauce with White Rice & Sweet Plantain with Boiled Egg.
  WUIJTIKGYKTITIJTZYOOGS3V: "/images/meals/native-rice.jpg", // Native Rice
  SK4KJ4DC7SCSW4IHCWYN5LQ2: "/images/meals/peppered-tilapia.jpg", // Peppered Tilapia Fish ( Stewed Tilapia Fish)
  VP4ISX5BX54MRWO4CAUCMQ6Y: "/images/meals/seafood-okro.jpg", // Seafood Okro
  ZBY6B3C7YT2LVMJCRCN3JHLY: "/images/meals/mackerel-sauce.jpg", // Mackerel Sauce
  YQ22DQXMXOGLHEORFCGWR342: "/images/meals/catfish-peppersoup.jpg", // Catfish Peppersoup
  RHT4MXXOEWYT5TXGGN3N2IIK: "/images/meals/chinese-fried-rice.jpg", // Chinese Friedrice
  "5WT2QSPDCIR72RSI5PMQDDBJ": "/images/meals/peppered-turkey.jpg", // Peppered Turkey Flats
  "66QIDYXX65WCFFWA3XIIGYBN": "/images/meals/bitterleaf-soup.jpg", // Bitterleaf Soup ( Ofe Onugbu)
  "7D7MJ7Z5HFD6B5AZYB5UNTFD": "/images/meals/puff-puff.jpg", // Sweet and Yummy Puffpuff
  GUFLGZO57VVWYXAM5QAUUU3P: "/images/meals/beef-samosa.jpg", // Crispy Beef Samosa
  U5DIAQOJTYVXPLBG5FKJ3SCI: "/images/meals/stewed-croaker-fish.jpg", // Peppered Whiting Fish

  // 43-50: Standalone Proteins Category
  VELBO4GYJYX4OOYM3ESLQS63: "/images/meals/peppered-chicken.jpg", // Chicken Wings (6pcs)
  NVEK4IPEDIW36UR5CVS3UMH5: "/images/meals/peppered-tilapia.jpg", // Peppered Tilapia Fish (2pcs)
  GQQ6I5GD7G57A2LQ7KFNZTQ2: "/images/meals/peppered-turkey.jpg", // Peppered Turkey Wing
  OIVAPDGFOQOESRVEYBWDG6IS: "/images/meals/peppered-beef.jpg", // Peppered Beef (Bite Sizes)
  NTFQYLJGZQ6ASERBSAVXAVSA: "/images/meals/stewed-croaker-fish.jpg", // Peppered Croaker Fish (Bite Sizes)
  WXYJ6KYXLEWBYRVFWUPHZAPX: "/images/meals/asun-goat-meat.jpg", // Peppered Goat Meat (Bite Sizes)
  APJVQ3EXAMXFVQL66GMW63YD: "/images/meals/leg-quarter-chicken.jpg", // Leg Quarter Chicken
  "6SKNPIUEBOD5FOTFKZKNGBXH": "/images/meals/peppered-mackerel.jpg", // Peppered Mackerel Fish

  // 51-56: Standalone Drinks Category
  ECKAFDE4IZV4CQVLBRLE2EJL: "/images/meals/chapman-drink.jpg", // Chapman (Orange)
  "4UGE62ZMB3V4GSLHJHU6KHQM": "/images/meals/chapman-drink.jpg", // Chapman (Mango)
  NO3YTZNGK4JH5DLEPIAEDJCR: "/images/meals/coca-cola.jpg", // Coca-Cola
  KHMOAQYHZJOC43AZO7BZVQCQ: "/images/meals/sprite.jpg", // Sprite
  WW6BFISFK5TOH4H3NDSOJDLJ: "/images/meals/fanta.jpg", // Fanta
  HKOG6XGDAAJUQHUVWO3TEW7K: "/images/meals/bottled-water.jpg", // Bottled Water

  // 57+: Newly added Square Items
  JYEWJK46OZ2HIPBEI5QYYHWS: "/images/meals/asun-jollof.jpg", // Asun Jollof
  "6TV4T5XFRWQ6FDZ3X33KUUQL": "/images/meals/mackerel-sauce.jpg", // Fried Plantain and Mackerel Sauce
  QCJR2BIDZXZVUR5TXGEVDU63: "/images/meals/peppered-beef.jpg", // Beef Suya
};

/**
 * Resolves the authoritative watermark-free image URL for a Square catalog item.
 * Prioritizes curated high-resolution local assets for known Square catalog item IDs,
 * falling back to semantic name matching (e.g. Fisherman Soup) or the Square-hosted image URL.
 */
export function resolveCatalogItemImage(
  itemId: string,
  squareImageUrl?: string,
  itemName?: string | null
): string | undefined {
  if (CURATED_SQUARE_MEAL_IMAGES[itemId]) {
    return CURATED_SQUARE_MEAL_IMAGES[itemId];
  }
  if (itemName && /\bfisherman\b/i.test(itemName)) {
    return "/images/meals/fisherman-soup.jpg";
  }
  return squareImageUrl;
}
