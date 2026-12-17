# Guess the Commander: forklaring af app og kode

Mandatory 2 / eksamensprojekt i Mobiludvikling (React Native), efterår 2026.

## Om appen

<img src="screenshots/app/HomeScreen.jpg" width="220">

Guess the Commander er et gættespil for folk, der spiller Magic: The Gathering. Man ser et kort, hvor navnet er dækket til,
og skal gætte, hvad det hedder. Det er underholdning, men også en måde at lære kortnavnene på.

- Man har 5 liv og ét gæt pr. kort.
- Et rigtigt gæt giver 1 point. Et forkert gæt koster 1 liv.
- Efter hvert gæt bliver navnet afsløret.
- Når der ikke er flere liv, gemmes ens bedste score på en fælles highscore-liste.

### Teknologi

| Valg | Hvorfor |
|---|---|
| React Native og Expo | Det, vi har brugt i kurset. Appen kan testes direkte på telefonen med Expo Go |
| Firebase Auth og Firestore | Login og database i samme løsning, uden at jeg skal lave min egen server |
| Scryfall API | Gratis kortdata og billeder, og det kræver ingen API-nøgle |

### Kodens opbygning

Koden er delt op, så hver mappe har én opgave:

- `screens/`: én fil pr. skærm
- `components/`: dele af skærmen, f.eks. kortet og tekstfeltet
- `hooks/`: spillogikken
- `services/`: al kontakt med Scryfall og Firebase
- `navigation/`: skift mellem skærmene

Skærmene kalder aldrig Scryfall eller Firebase direkte. Skal jeg f.eks. skifte database, er det kun filerne i `services/`,
der skal ændres.

## 1. Login og navigation

| App | Kode |
|---|---|
| <img src="screenshots/app/LoginScreen.jpg" width="220"> | `src/services/auth.js`<br><img src="screenshots/code/FireBaseLogin.png" width="520"><br><br>`src/navigation/AppNavigator.js`<br><img src="screenshots/code/AppNavigator.png" width="520"> |

Firebase Auth opretter brugere og logger dem ind med e-mail og adgangskode. Når man opretter en bruger, gemmes navnet som
`displayName`, så det kan vises på highscore-listen.

`AppNavigator` lytter efter login og logout med `onUserChanged` og gemmer brugeren i `user`:

- `undefined`: Firebase er ikke færdig med at tjekke, så der vises ingenting endnu.
- `null`: ingen er logget ind, så kun login-skærmen findes.
- en bruger: spillets skærme findes.

Derfor skal login-skærmen ikke selv navigere videre. Når `user` ændrer sig, skifter appen skærm af sig selv.

## 2. Hentning af et tilfældigt kort

| App | Kode |
|---|---|
| <img src="screenshots/app/GameScreen.jpg" width="220"> | `src/services/scryfall.js`<br><img src="screenshots/code/scryfall.png" width="520"> |

`QUERY` bestemmer, hvilke kort der kan komme: kun sjældne kort, der kan være commander. `-o:~` fjerner kort, der nævner
deres eget navn i teksten, for ellers ville svaret stå på kortet.

`fetchRandomCard` henter først kortets data og derefter billedet. Scryfall kræver en `User-Agent`-header, men `<Image>` på
Android sender ikke mine headers med, så billedet blev afvist. Løsningen var at hente billedet med `fetch` og lave det om til
en data-URI, dvs. en tekststreng, der indeholder hele billedet. Den kan `<Image>` vise direkte.

## 3. Forslag, mens man skriver

| App | Kode |
|---|---|
| <img src="screenshots/app/GameScreenHelp.jpg" width="220"> | `src/components/GuessInput.js`<br><img src="screenshots/code/GuessInput.png" width="520"> |

Teksten i feltet ligger i `useState`. Hver gang man skriver et bogstav, tegnes komponenten igen, og `filter` finder de navne,
der starter med teksten. Navnene er hentet på forhånd, så der er ingen kald til API'et, mens man skriver.

Forslagene vises i en `FlatList`. Et tryk på et forslag er selve gættet og sendes tilbage til spillet med `onGuess`, som
komponenten får som prop. Gættet er derfor altid et navn fra listen, og spilleren taber ikke på en stavefejl.

## 4. Gæt, liv og score

| App | Kode |
|---|---|
| <img src="screenshots/app/GameScreenWrong.jpg" width="220"> | `src/hooks/useGame.js`<br><img src="screenshots/code/useGame.png" width="520"> |

Al spillogik ligger i min egen hook, `useGame`. `GameScreen` skal derfor kun vise det, den får tilbage:
hjerterne, scoren og teksten "Correct!" eller "Wrong!".

- `makeGuess` sammenligner gættet med kortets navn. Er det rigtigt, stiger scoren med 1. Ellers mister man et liv.
- `nextCard` nulstiller gættet og henter et nyt kort. Imens er `card` lig `null`, og så viser skærmen en spinner.
- `useEffect` med en tom liste (`[]`) kører én gang, når spillet starter. Den henter det første kort og navnene til forslagene.

## 5. Tildækning og animation

| Før gættet | Efter gættet |
|---|---|
| <img src="screenshots/app/GameScreen.jpg" width="220"> | <img src="screenshots/app/GameScreenCorrect.jpg" width="220"> |

*Billederne viser to forskellige kort.*

`src/components/CardImage.js`

<img src="screenshots/code/CardImage.png" width="520">

Navnet er dækket af en `Animated.View`, der ligger oven på billedet. Når spilleren har gættet, bliver `revealed` til `true`, og
`Animated.timing` ændrer gennemsigtigheden fra 1 til 0 på et halvt sekund. Ved et nyt kort sættes den straks tilbage til 1.

`useRef` sørger for, at det er den samme animationsværdi, hver gang komponenten tegnes igen.

### Samme kort i to størrelser

| Uden tastatur | Med tastatur |
|---|---|
| <img src="screenshots/app/GameScreen.jpg" width="220"> | <img src="screenshots/app/GameScreenWithKeyboard.jpg" width="220"> |

**Kortets størrelse** beregnes i `src/screens/GameScreen.js`:

<img src="screenshots/code/KeyBoard.png" width="620">

Når tastaturet åbner, gør `KeyboardAvoidingView` området til kortet lavere. `onLayout` (længere nede i samme fil) måler den nye
højde og gemmer den i `contentHeight`, og så beregnes `cardWidth` igen. Kortet fylder højst 90 % af skærmens bredde, og der er altid afsat plads til
tekstfeltet under det (`SPACE_BELOW_CARD`). Bredden sendes til `CardImage` som prop.

**Tildækningens størrelse** følger kortet og bestemmes af stylen i `src/components/CardImage.js`:

<img src="screenshots/code/CardStyle.png" width="390">

`aspectRatio` giver kortet den rigtige højde ud fra bredden. Tildækningen er placeret med procenter i stedet for faste pixels,
så den dækker navnet uanset kortets størrelse.

## 6. Highscores i Firestore

| Før: rekorden er 0 | Nyt spil: score 1 | Efter: rekorden er 1 |
|---|---|---|
| <img src="screenshots/app/HighscoreScreen.jpg" width="200"> | <img src="screenshots/app/GameOverScreen.jpg" width="200"> | <img src="screenshots/app/HighscoreScreenPoints.jpg" width="200"> |

Når game over-skærmen åbner, kalder den `saveScore`. Her er 1 bedre end den gamle rekord på 0, så dokumentet opdateres.

`src/services/highscores.js`

<img src="screenshots/code/highscores.png" width="620">

Hver bruger har ét dokument i `highscores`, og dokumentets id er brugerens id. Så kan man kun stå på listen én gang. Alle fire
CRUD-operationer er i brug:

- **Create:** `setDoc` opretter dokumentet efter brugerens første spil.
- **Read:** `getDocs` henter de 20 bedste scorer med den højeste først.
- **Update:** `updateDoc` opdaterer scoren, men kun hvis den er bedre end den gamle.
- **Delete:** `deleteDoc` sletter brugerens egen score.

Delete-knappen vises kun ud for ens egen score. Reglerne i Firestore sikrer også, at man kun kan ændre og slette sit eget
dokument.
