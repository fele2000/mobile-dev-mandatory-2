// Required by Scryfall
const HEADERS = { "User-Agent": "GuessTheCommander/1.0", Accept: "application/json" };

// Rare and mythic commanders that don't mention their own name (-o:~)
const QUERY =
  "-o:~ is:commander layout:normal (r:rare or r:mythic) -is:funny game:paper " +
  "frame:2015 -is:fullart -is:showcase -is:borderless -is:extendedart -name:/\\./";

export async function fetchRandomCard() {
  const url = "https://api.scryfall.com/cards/random?q=" + encodeURIComponent(QUERY);
  const response = await fetch(url, { headers: HEADERS });
  const card = await response.json();

  // <Image> can't send our headers on Android, so we fetch the image as a data URI
  const imageResponse = await fetch(card.image_uris.normal, { headers: HEADERS });
  const blob = await imageResponse.blob();
  const imageUri = await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });

  return { name: card.name, imageUri };
}

// Saved, so the names are only fetched once
let cachedNames = null;

// All card names for the suggestions, fetched page by page
export async function fetchAllNames() {
  if (cachedNames) {
    return cachedNames;
  }

  let url = "https://api.scryfall.com/cards/search?q=" + encodeURIComponent(QUERY);
  const names = [];

  while (url) {
    const response = await fetch(url, { headers: HEADERS });
    const page = await response.json();
    names.push(...page.data.map((card) => card.name));
    url = page.has_more ? page.next_page : null;
  }

  cachedNames = names;
  return names;
}
