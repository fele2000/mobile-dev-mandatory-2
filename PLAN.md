# Projektplan – "Guess the Commander" (MTG-gættespil)

Mandatory 2 / eksamensprojekt – Mobiludvikling (React Native), efterår 2026.
Soloprojekt. Emnet er godkendt af underviser.

## 1. Idé

Et gættespil i React Native (Expo). Spilleren får vist et helt Magic: The Gathering-kort (en commander, dvs. et kort,
der kan lede et Commander-deck, typisk en legendary creature), men
kortets navn er dækket til. Spilleren skriver et gæt på navnet. Efter gættet afslører en kort
animation navnet (tildækningen toner væk på 0,5 sekund), uanset om svaret var rigtigt eller forkert.

- Spilleren starter med **5 liv** for hele spillet.
- Der er **ét gæt pr. kort**. Efter gættet kommer der altid et nyt kort.
- Et rigtigt gæt giver point. Et forkert gæt koster 1 liv.
- Ved 0 liv er spillet slut, og spilleren ser sin score.

## 2. Teknologi

| Område               | Valg                                                        | Begrundelse                                            |
| -------------------- | ----------------------------------------------------------- | ------------------------------------------------------ |
| Framework            | React Native med Expo                                       | Som i kurset                                           |
| Test-enhed           | Fysisk Android-telefon via Expo Go                          | Hurtigt at teste                                       |
| Kortdata og billeder | [Scryfall API](https://scryfall.com/docs/api)               | Gratis, ingen API-nøgle, har billeder i høj kvalitet   |
| Navigation           | `@react-navigation/native` + `native-stack`                 | Som i kurset (uge 37)                                  |
| Animation            | Den indbyggede `Animated` (ingen ekstra pakke)              | Kursets emne: bevægelser og animation (uge 45)         |
| Cloud-database       | Firebase Firestore                                          | Highscores, så niveauet passer til kursets cloud-emner |
| Login                | Firebase Auth (e-mail/adgangskode)                          | Kursets emne: brugeradministration (uge 43)            |
| Lokal lagring        | AsyncStorage                                                | Husker login mellem app-starter (Firebase Auth)        |

### Scryfall – vigtige detaljer

- Tilfældigt kort: `GET https://api.scryfall.com/cards/random?q=<query>`
- Billede: `image_uris.normal` (488×680) eller `image_uris.large`.
- **Faldgrube:** Billedserveren (`cards.scryfall.io`) afviser Androids standard-User-Agent (`okhttp`) med 400.
  `<Image>` på Android ignorerer `headers` i `source` (testet: stadig 400). Derfor henter `scryfall.js` billedet selv med
  `fetch` og vores User-Agent og giver `<Image>` det som data-URI (`FileReader.readAsDataURL`).
- Krav: Send headerne `User-Agent` (et appnavn) og `Accept: application/json`. Hold under ca. 10 kald i sekundet.
- **Faldgrube:** Mange kort nævner deres eget navn i regelteksten. Brug `-o:~` i forespørgslen for at
  udelukke dem (`~` står for kortets eget navn i Scryfalls søgesyntaks).
- Basisforespørgsel (testet, ca. 900 kort):
  `-o:~ is:commander layout:normal (r:rare or r:mythic) -is:funny game:paper frame:2015 -is:fullart -is:showcase -is:borderless -is:extendedart -name:/\./`.
  Kun rare og mythic rare-kort, der kan være commander (mest legendary creatures).
- `-o:~` fanger også korte navne i teksten ("Abaddon" for "Abaddon the Despoiler"), men ikke for navne med punktum
  ("U.S.S. Enterprise-D", "Lt. Arex"). Derfor `-name:/\./`, som fjerner 32 kort (testet: 13 lækkede navnet).
  `layout:normal` fjerner alt, der ikke er et almindeligt kort: tokens, emblemer, planes, schemes, dobbeltsidede, split-,
  flip- og adventure-kort samt `front_card`. Rammefiltrene sikrer, at navnebjælken sidder samme sted.

### Tildækning af navnet

- Kortbilledet vises med fast billedformat (488:680 ≈ 0,717).
- Et `View` lægges absolut oven på billedet med **procentbaseret** position: top 4,5 %, højde 6,5 %, 5,5 % fra hver side
  (målt på 2015-rammen). Så passer overlayet uanset skærmstørrelse. Procenterne står direkte i `CardImage`s style.
- Hele navnebjælken dækkes, også manaomkostningen (den kan senere blive et hint).
- Kort med andre rammer (gamle kanter, showcase, fuld kunst) har navnet et andet sted. De udelukkes i forespørgslen.
- Afsløring: tildækningen er et `Animated.View`, hvis `opacity` animeres fra 1 til 0 med `Animated.timing` (500 ms).

### Layout på spilskærmen og tastaturet

- `KeyboardAvoidingView` (`behavior="padding"`) skubber indholdet op over tastaturet. Uden den dækker tastaturet feltet,
  fordi skærmene i native stack ikke selv bliver mindre på Android.
- Kortets størrelse beregnes ud fra den plads, der er: højst 90 % af skærmbredden, og lavt nok til, at feltet kan være
  under det. Højden kommer fra `onLayout`, og der afsættes `SPACE_BELOW_CARD = 155` punkter under kortet (fundet ved test).
  Når tastaturet åbner, bliver området lavere, og kortet bliver automatisk mindre.

### Gæt med forslag (auto-fill som i LoLdle)

- Ved start hentes navnene på alle kort i spillet (samme forespørgsel, ca. 900 navne, 6 sider fra `/cards/search`).
- Mens spilleren skriver, vises navne, der **starter med** teksten, i en `FlatList` lige over feltet (oven på kortets
  nederste del), så tastaturet ikke dækker den. Filtreringen sker lokalt, så der er ingen kald til Scryfall pr. tastetryk.
- Et tryk på et forslag er gættet. Gættet er derfor altid et præcist kortnavn, og tjekket er bare `guess === card.name`.
  Der er ikke brug for normalisering eller tolerance for tastefejl.

## 3. Skærme

1. **Login / opret bruger** (Firebase Auth)
2. **Hjem**: start spil, se highscores, log ud
3. **Spil**: kortbillede med tildækning, tekstfelt med forslag (tryk = gæt), liv (♥×5), score
4. **Afslør** (del af spilskærmen): animation, der fjerner tildækningen, og visning af rigtigt/forkert, derefter "Næste kort"
5. **Game over**: score, gemmes i Firestore. Spil igen, highscores eller hjem
6. **Highscores**: liste (FlatList) fra Firestore, sorteret efter score. Egen score kan slettes

## 4. Mappestruktur

Enkel opdeling: hver mappe har én opgave, og der er ingen ekstra lag.

```
App.js                 # Indgang: starter navigationen, intet andet
src/
  screens/             # Én fil pr. skærm. Sætter komponenter sammen og viser data
                       #   LoginScreen, HomeScreen, GameScreen, GameOverScreen, HighscoreScreen
  components/          # Genbrugelige UI-dele uden egen datahentning
                       #   CardImage (billede og tildækning), GuessInput (felt og forslag)
  navigation/          # AppNavigator.js: stack-navigatoren. Viser Login eller spillets skærme efter login-status
  hooks/               # Spillogik som custom hook: useGame (liv, score, nyt kort, gæt)
  services/            # Al kontakt med omverdenen
                       #   scryfall.js (tilfældigt kort og alle navne), firebase.js (opsætning),
                       #   auth.js (login, opret, log ud), highscores.js (CRUD)
  utils/               # Rene hjælpefunktioner uden React. Kun hvis der opstår behov
  constants.js         # Kun værdier, der bruges flere steder. Ikke oprettet (START_LIVES ligger i useGame)
```

**Regler:**

- Skærme kalder hooks og services, aldrig `fetch` eller Firebase direkte.
- Komponenter får data via props.
- Logik i `utils/` kender ikke til React.
- Opret kun en ny mappe eller fil, når der er brug for den.

## 5. Datamodel (Firestore)

Ét dokument pr. bruger med brugerens bedste score. Dokumentets id er brugerens uid.

```
highscores/{uid}
  name: string     # brugerens displayName, sat ved oprettelse
  score: number
```

CRUD-dækning:

- **Create:** første spil opretter dokumentet (`setDoc`).
- **Read:** top 20 på highscore-skærmen (`getDocs` med `orderBy("score", "desc")`).
- **Update:** ny rekord opdaterer dokumentet (`updateDoc`).
- **Delete:** brugeren kan slette sin egen score (`deleteDoc`).

Sikkerhedsregler (Firestore → Rules):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /highscores/{userId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Firebase-konfigurationen ligger i `.env` (ikke committed). Skabelonen er `.env.example`.

## 6. Milepæle

| Uge | Dato          | Mål                                                                                                              |
| --- | ------------- | ---------------------------------------------------------------------------------------------------------------- |
| 47  | 16/11–22/11   | Plan og CLAUDE.md. Emnet godkendt af Jon ✓. Expo-projekt oprettes og kører på Android                            |
| 48  | 23/11–29/11   | Scryfall, tildækning, gæt med forslag, animation, liv/score, navigation, Firebase Auth og highscores ✓            |
| 49  | 30/11–4/12    | Test og rettelser. **Video under 1 min. sendes til jone@ek.dk senest fre. 4/12 kl. 23.59**                       |
| 50  | 7/12–13/12    | Buffer                                                                                                           |
| 51  | 14/12–        | Polering, fejlhåndtering, screenshots og skriftlig forklaring                                                    |
| —   | 12.–15/1 2027 | Eksamen                                                                                                          |

## 7. Aflevering

- Screenshots af koden og af appen (ligger i `screenshots/code` og `screenshots/app`)
- Forklaring af det vigtigste i koden (`FORKLARING.md`)
- Frist for Mandatory 2: **fredag 18/12-2026 kl. 12.00**
- Demo-video under 1 minut (frist 4/12)

## 8. Mulige udvidelser (kun hvis der er tid)

- Hints: ét liv for at se manaomkostning eller korttype
- Sværhedsgrader og tidsbegrænsning
- Dagligt kort (samme kort for alle den dag)
- Gestus: swipe for at springe et kort over
- Haptisk feedback ved rigtigt/forkert svar (`expo-haptics`)
