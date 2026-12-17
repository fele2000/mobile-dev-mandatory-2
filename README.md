# Guess the Commander 🃏

Et gættespil til mobilen, bygget i React Native (Expo). Du ser en Magic: The Gathering-commander, hvor navnet
er dækket til, og skal gætte kortets navn. Du har 5 liv. Efter hvert gæt afslører en animation det rigtige navn.

## Sådan spiller du

1. Opret en bruger eller log ind.
2. Tryk **Play**. Et tilfældigt kort vises med navnet dækket til.
3. Begynd at skrive navnet. Der kommer forslag frem, der starter med det, du har skrevet. Tryk på et forslag for at gætte.
4. Rigtigt gæt giver 1 point. Forkert gæt koster 1 liv. Uanset hvad toner tildækningen væk og viser navnet.
5. Ved 0 liv er spillet slut. Din bedste score gemmes på highscore-listen.

## Funktioner

- Tilfældige commanders (rare og mythic, ca. 900 kort) hentet fra [Scryfall API](https://scryfall.com/docs/api)
- Navnet er dækket til og afsløres med en fade-animation efter hvert gæt
- Forslag mens du skriver (auto-fill), så du kan vælge den præcise version af et kort
- 5 liv, score og game over
- Login og oprettelse af bruger med Firebase Auth (login huskes mellem app-starter)
- Highscore-liste i Firebase Firestore med fuld CRUD: opret, læs, opdatér ved ny rekord og slet egen score

## Teknologi

React Native · Expo (SDK 58) · React Navigation (native stack) · Animated · Firebase (Auth og Firestore) · Scryfall API

## Kom i gang

Kræver Node 26 (LTS) og Expo Go på telefonen.

### 1. Firebase

1. Opret et projekt i [Firebase-konsollen](https://console.firebase.google.com).
2. **Authentication → Sign-in method:** Slå **Email/Password** til.
3. **Firestore Database:** Opret en database (standard-id, production mode).
4. **Firestore → Rules:** Indsæt reglerne fra [PLAN.md, afsnit 5](PLAN.md#5-datamodel-firestore).
5. **Project settings → Your apps:** Tilføj en web-app og kopiér værdierne fra `firebaseConfig`.
6. Kopiér `.env.example` til `.env` og udfyld værdierne. `.env` committes ikke.

### 2. Start appen

```bash
npm install
npx expo start -c
```

Scan QR-koden med **Expo Go** på en Android- eller iOS-telefon. `-c` rydder cachen, så værdierne fra `.env` kommer med.

## Kodens opbygning

```
App.js                  Starter navigationen
src/
  navigation/           AppNavigator: viser Login eller spillets skærme efter login-status
  screens/              Login, Home, Game, GameOver og Highscore
  components/           CardImage (kort med tildækning og animation), GuessInput (felt med forslag)
  hooks/                useGame: spillogikken (liv, score, kort og gæt)
  services/             scryfall.js, firebase.js, auth.js og highscores.js: al kontakt med omverdenen
```

Skærmene kalder aldrig `fetch` eller Firebase direkte, kun gennem `services/` og `hooks/`.

Se [FORKLARING.md](FORKLARING.md) for en uddybning af, hvordan de vigtigste dele af koden virker.

## Dokumentation

- [FORKLARING.md](FORKLARING.md): gennemgang af appen og det vigtigste i koden, med screenshots side om side
- [PLAN.md](PLAN.md): projektplan, tekniske detaljer og faldgruber, skærme, datamodel og milepæle

## Ansvarsfraskrivelse

Kortbilleder og -data kommer fra Scryfall. Magic: The Gathering er et varemærke tilhørende Wizards of the Coast.
Dette er et uofficielt studieprojekt uden kommerciel interesse og er ikke godkendt af eller tilknyttet Wizards of the Coast.
