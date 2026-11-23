// Scryfall requires these headers on every request.
const HEADERS = { "User-Agent": "GuessTheCommander/1.0", Accept: "application/json" };

// Only normal rare/mythic cards that can be a commander, with a modern frame
// and no self-reference in the text. Names with a period ("U.S.S. Enterprise")
// are skipped, because Scryfall's -o:~ misses their short names in the text.
const QUERY =
  "-o:~ is:commander layout:normal (r:rare or r:mythic) -is:funny game:paper " +
  "frame:2015 -is:fullart -is:showcase -is:borderless -is:extendedart -name:/\\./";

export async function fetchRandomCard() {
  const url = "https://api.scryfall.com/cards/random?q=" + encodeURIComponent(QUERY);
  const response = await fetch(url, { headers: HEADERS });
  const card = await response.json();

  // <Image> on Android can't send our headers, so we download the image ourselves
  // and turn it into a data URI ("data:image/jpeg;base64,...").
  const imageResponse = await fetch(card.image_uris.normal, { headers: HEADERS });
  const blob = await imageResponse.blob();
  const imageUri = await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });

  return { name: card.name, imageUri };
}
