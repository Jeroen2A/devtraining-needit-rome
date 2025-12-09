const outputEl = document.getElementById("output");
const formEl = document.getElementById("command-form");
const inputEl = document.getElementById("command-input");
const quickButtons = document.querySelectorAll(".quick-buttons button");

const MULTI_WORD_VERBS = [
  "naar binnen",
  "naar buiten",
  "val aan",
  "trek uit",
  "steek aan",
  "laat vallen",
];

const VERB_ALIASES = new Map([
  ["pak", "neem"],
  ["l", "kijk"],
  ["i", "inventaris"],
  ["z", "wacht"],
]);

const ALLOWED_VERBS = new Set([
  "noord",
  "zuid",
  "oost",
  "west",
  "omhoog",
  "omlaag",
  "ga",
  "naar binnen",
  "naar buiten",
  "klim",
  "kijk",
  "bekijk",
  "onderzoek",
  "lees",
  "zoek",
  "neem",
  "laat vallen",
  "open",
  "sluit",
  "ontgrendel",
  "vergrendel",
  "eet",
  "drink",
  "draag",
  "trek uit",
  "steek aan",
  "doof",
  "duw",
  "trek",
  "verplaats",
  "val aan",
  "sla",
  "dood",
  "vecht",
  "gooi",
  "inventaris",
  "score",
  "bewaar",
  "laad",
  "herstart",
  "stop",
  "wacht",
  "help",
  "schreeuw",
  "bid",
]);

const state = {
  location: "binnenhof",
  inventory: [],
  score: 0,
  turns: 0,
  basketTaken: false,
  hatchFound: false,
  hatchOpen: false,
  lanternLit: false,
  libraryUnlocked: false,
  manifestRead: false,
  tramSynced: false,
  parkaWorn: false,
  droneCoreRevealed: false,
  wolfDefeated: false,
  packageDelivered: false,
};

const rooms = {
  binnenhof: {
    name: "Binnenhofplein",
    description: () =>
      `Klimaatactivisten duiken voor waterkanonnen terwijl jij bij de servicepanelen van het Binnenhof staat. ${
        state.hatchOpen
          ? "Het luik naar het datakanaal staat open en zuigt koele lucht omhoog."
          : state.hatchFound
          ? "Een verzonken onderhoudsluik glinstert tussen de straatstenen."
          : "Er moet ergens een onderhoudsluik zijn dat je naar beneden brengt."
      } De lucht ruikt naar ozon en natte stoepkrijt-leuzen.`,
    exits: {
      noord: "datakanaal",
      "naar binnen": "datakanaal",
      oost: "ambassadepassage",
    },
  },
  datakanaal: {
    name: "Ondergronds Datakanaal",
    description: () =>
      state.lanternLit
        ? "Neonleidingen pulseren onder het Binnenhof. Condens druipt van kabelbundels en een deur met gemeentelogo knippert rood."
        : "Het is bijna volledig donker; je ziet alleen contouren van leidingen.",
    exits: {
      zuid: "binnenhof",
      "naar buiten": "binnenhof",
      west: "tramtunnel",
      oost: "bibliotheek",
    },
  },
  bibliotheek: {
    name: "Bibliotheek Den Haag XR-vleugel",
    description: () =>
      "Rijen fysieke boeken contrasteren met holografische displays. Oma's vrijwilligershoek straalt rust uit tussen de datachaos.",
    exits: {
      west: "datakanaal",
      zuid: "ambassadepassage",
    },
  },
  ambassadepassage: {
    name: "Ambassadepassage",
    description: () =>
      "Diplomatieke bermen vol microbots scheiden de ministeries. Een zijpad leidt richting de Laan van Meerdervoort.",
    exits: {
      west: "tramtunnel",
      noord: "bibliotheek",
      oost: "sunnycourt",
    },
  },
  tramtunnel: {
    name: "Tramtunnel Grote Markt",
    description: () =>
      state.tramSynced
        ? "De RegioCitadis staat stil. Een servicebordes geeft toegang tot een nooduitgang."
        : "Tram 3 suist langs; je voelt de luchtverplaatsing. Zonder timing is oversteken levensgevaarlijk.",
    exits: {
      oost: "datakanaal",
      noord: "ambassadepassage",
    },
  },
  sunnycourt: {
    name: "Sunny Court, Laan van Meerdervoort",
    description: () =>
      "Een rooftop garden vol saffraan en mosseltuintjes boven Sunny Court. Drones zoemen tussen de Waldeck Pyrmontkade en de binnentuin.",
    exits: {
      west: "ambassadepassage",
      oost: "amaze",
    },
  },
  amaze: {
    name: "Amaze VR, Torenstraat 140",
    description: () =>
      "Projectors werpen AR-wolven over tram 3 terwijl ijssalon Florencia damp afgeeft. De Wolf herprogrammeert de stad vanuit dit VR-lab.",
    exits: {
      west: "sunnycourt",
      noord: "strand",
    },
  },
  strand: {
    name: "Strand bij La Cantina",
    description: () =>
      "Wind giert langs de bunkers. La Cantina fungeert als noodcentrale waar grootmoeder wacht op jouw levering.",
    exits: {
      zuid: "amaze",
    },
  },
};

const items = {
  "slimme mand": {
    description:
      "Een slimme mand met medicinale gewassen en sensoren die sabotage detecteren.",
    location: "binnenhof",
    portable: true,
  },
  "zonne-lantaarn": {
    description: "Een opvouwbare lantaarn die alleen werkt als je haar aansteekt.",
    location: "binnenhof",
    portable: true,
  },
  sleutelkaart: {
    description:
      "Een versleten gemeentelijke sleutelkaart met oma's initialen. Handig voor deuren met rood licht.",
    location: "datakanaal",
    portable: true,
    hidden: true,
  },
  manifest: {
    description:
      "Oma's manifest waarin staat hoe de Wolf de stadsmuur wil neerhalen.",
    location: "bibliotheek",
    portable: false,
  },
  waterkanister: {
    description:
      "Een metalen kanister met gedestilleerd water. Perfect om sensors te koelen.",
    location: "tramtunnel",
    portable: true,
  },
  capuchonparka: {
    description:
      "Een stealth-parka die je warmtebeeld maskeert. Ideaal voor drones.",
    location: "ambassadepassage",
    portable: true,
  },
  dronekern: {
    description:
      "De geheugen kern van een afgedankte patrouilledrone. Werpt elektrische storingen.",
    location: "sunnycourt",
    portable: true,
    hidden: true,
  },
};

function findItemKey(query) {
  if (!query) return "";
  const lowered = query.toLowerCase();
  if (items[lowered]) {
    return lowered;
  }
  return Object.keys(items).find((name) => name.includes(lowered)) || "";
}

function appendOutput(text) {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  outputEl.appendChild(paragraph);
  outputEl.scrollTop = outputEl.scrollHeight;
}

function describeRoom() {
  const room = rooms[state.location];
  appendOutput(`\n${room.name}`);
  appendOutput(room.description());
  listVisibleItems();
  if (state.location === "amaze" && !state.wolfDefeated) {
    appendOutput(
      "De Wolf projecteert zich als een glitchende avatar. Je voelt de hitte van de generator naast de VR-kubus."
    );
  }
  if (state.location === "strand") {
    attemptDelivery();
  }
}

function listVisibleItems() {
  const visible = Object.entries(items)
    .filter(
      ([, item]) => item.location === state.location && !item.hidden && item.portable !== false
    )
    .map(([name]) => name);

  if (visible.length) {
    appendOutput(`Je ziet hier: ${visible.join(", ")}.`);
  }
}

function updateScore(points, reason) {
  state.score += points;
  if (reason) {
    appendOutput(`${reason} (+${points} punten, totaal ${state.score}).`);
  }
}

function normalizeTarget(text) {
  if (!text) return "";
  return text
    .replace(/^(de|het|een)\s+/i, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function extractVerb(command) {
  const trimmed = command.trim();
  if (!trimmed) return { verb: "", rest: "" };

  for (const multi of MULTI_WORD_VERBS) {
    if (trimmed.startsWith(multi)) {
      return {
        verb: multi,
        rest: trimmed.slice(multi.length).trim(),
      };
    }
  }

  const [verb, ...restParts] = trimmed.split(/\s+/);
  return {
    verb,
    rest: restParts.join(" ").trim(),
  };
}

function normalizeVerb(rawVerb) {
  const lowered = rawVerb.toLowerCase();
  return VERB_ALIASES.get(lowered) || lowered;
}

function isDirection(word) {
  return ["noord", "zuid", "oost", "west", "omhoog", "omlaag"].includes(word);
}

function attemptMove(direction) {
  const dir = direction.toLowerCase();
  const room = rooms[state.location];
  const destination = room.exits[dir];
  if (!destination) {
    appendOutput("Je kunt daar niet langs.");
    return;
  }
  if (destination === "datakanaal" && !state.hatchOpen) {
    appendOutput("Het luik is dicht; je moet het eerst openen.");
    return;
  }
  if (destination === "bibliotheek" && !state.libraryUnlocked) {
    appendOutput("De deur weigert. Misschien kun je hem ontgrendelen.");
    return;
  }
  if (destination === "ambassadepassage" && state.location === "tramtunnel" && !state.tramSynced) {
    appendOutput("De tram raast nog. Wacht tot hij stilvalt.");
    return;
  }
  if (destination === "sunnycourt" && !state.parkaWorn) {
    appendOutput("Zonder stealth-parka zouden de drones je meteen spotten.");
    return;
  }
  state.location = destination;
  describeRoom();
}

function handleTake(target) {
  const name = normalizeTarget(target);
  if (!name) {
    appendOutput("Wat wil je meenemen?");
    return;
  }
  const key = findItemKey(name);
  if (!key) {
    appendOutput("Dat zie je hier niet.");
    return;
  }
  const item = items[key];
  if (!item || item.hidden || item.location !== state.location) {
    appendOutput("Dat zie je hier niet.");
    return;
  }
  if (item.portable === false) {
    appendOutput("Dat past niet in je inventaris.");
    return;
  }
  if (!state.inventory.includes(key)) {
    state.inventory.push(key);
  }
  item.location = "inventory";
  appendOutput(`Je neemt de ${key}.`);
  if (key === "slimme mand" && !state.basketTaken) {
    state.basketTaken = true;
    updateScore(5, "De mand voelt veilig in je handen");
  }
}

function handleDrop(target) {
  const name = normalizeTarget(target);
  if (!name) {
    appendOutput("Wat wil je laten vallen?");
    return;
  }
  const key = findItemKey(name);
  if (!key || !state.inventory.includes(key)) {
    appendOutput("Dat draag je niet bij je.");
    return;
  }
  items[key].location = state.location;
  state.inventory = state.inventory.filter((item) => item !== key);
  appendOutput(`Je laat de ${key} hier achter.`);
}

function handleInventory() {
  if (!state.inventory.length) {
    appendOutput("Je draagt niets.");
    return;
  }
  appendOutput(`Je hebt: ${state.inventory.join(", ")}.`);
}

function handleSearch(target) {
  const name = normalizeTarget(target);
  if (state.location === "binnenhof" && !state.hatchFound) {
    state.hatchFound = true;
    appendOutput("Tussen de tegels vind je een verzonken onderhoudsluik.");
    updateScore(5, "Je vond het luik");
    return;
  }
  if (state.location === "datakanaal" && items.sleutelkaart.hidden) {
    items.sleutelkaart.hidden = false;
    appendOutput("Onder een kabeldek ligt oma's sleutelkaart te blinken.");
    updateScore(5, "De sleutelkaart is gevonden");
    return;
  }
  if (state.location === "bibliotheek" && !state.manifestRead) {
    appendOutput("Oma's manifest ligt klaar op een lessenaar. Misschien kun je het lezen.");
    return;
  }
  if (state.location === "sunnycourt" && !state.droneCoreRevealed) {
    appendOutput("Een zware plantenbak lijkt los te staan. Misschien kun je hem duwen.");
    return;
  }
  if (name) {
    appendOutput(`Je vindt niets bijzonders aan de ${name}.`);
  } else {
    appendOutput("Je speurt rond, maar niets springt eruit.");
  }
}

function openHatch() {
  if (state.location !== "binnenhof") {
    appendOutput("Er is hier geen luik.");
    return;
  }
  if (!state.hatchFound) {
    appendOutput("Je weet nog niet waar het luik precies zit.");
    return;
  }
  if (state.hatchOpen) {
    appendOutput("Het luik staat al open.");
    return;
  }
  state.hatchOpen = true;
  appendOutput("Met moeite schuif je het luik open. Koele lucht stroomt omhoog.");
  updateScore(5, "Je opent de route naar beneden");
}

function handlePush(target) {
  const name = normalizeTarget(target);
  if (state.location === "binnenhof" && name.includes("luik")) {
    openHatch();
    return;
  }
  if (state.location === "sunnycourt" && name.includes("plantenbak")) {
    if (state.droneCoreRevealed) {
      appendOutput("De plantenbak is al verschoven.");
      return;
    }
    state.droneCoreRevealed = true;
    items.dronekern.hidden = false;
    appendOutput(
      "Onder de bak vind je de kern van een gecrashte drone. Je kunt hem meenemen."
    );
    updateScore(10, "De dronekern is vrijgemaakt");
    return;
  }
  appendOutput("Er gebeurt niets bijzonders.");
}

function handleOpen(target) {
  const name = normalizeTarget(target);
  if (name.includes("luik")) {
    openHatch();
    return;
  }
  appendOutput("Het openen lukt niet of is niet nodig.");
}

function handleLight(target) {
  const name = normalizeTarget(target);
  const key = findItemKey(name);
  if (key === "zonne-lantaarn") {
    if (!state.inventory.includes(key)) {
      appendOutput("Je hebt geen lantaarn bij je.");
      return;
    }
    if (state.lanternLit) {
      appendOutput("De lantaarn brandt al.");
      return;
    }
    state.lanternLit = true;
    appendOutput("De lantaarn vult het datakanaal met warm licht.");
    updateScore(5, "Je verdrijft de duisternis");
    return;
  }
  appendOutput("Dat kun je niet aansteken.");
}

function handleExtinguish(target) {
  const name = normalizeTarget(target);
  const key = findItemKey(name);
  if (key === "zonne-lantaarn") {
    if (!state.lanternLit) {
      appendOutput("De lantaarn is al uit.");
      return;
    }
    state.lanternLit = false;
    appendOutput("Je dooft de lantaarn. Het wordt meteen donkerder.");
    return;
  }
  appendOutput("Niets om te doven.");
}

function handleUnlock(target) {
  const name = normalizeTarget(target);
  if (state.location === "datakanaal" && name.includes("deur")) {
    if (!state.inventory.includes("sleutelkaart")) {
      appendOutput("Je hebt geen sleutelkaart.");
      return;
    }
    if (state.libraryUnlocked) {
      appendOutput("De deur staat al ontgrendeld.");
      return;
    }
    state.libraryUnlocked = true;
    appendOutput("De deur zoemt groen en schuift open richting de bibliotheek.");
    updateScore(10, "De XR-vleugel is toegankelijk");
    return;
  }
  appendOutput("Er is hier niets om te ontgrendelen.");
}

function handleRead(target) {
  const name = normalizeTarget(target);
  if (state.location === "bibliotheek" && name === "manifest") {
    if (state.manifestRead) {
      appendOutput("Je bladert nog eens door het manifest. De boodschap is helder.");
      return;
    }
    state.manifestRead = true;
    appendOutput(
      "Het manifest waarschuwt dat de Wolf Amaze VR gebruikt om het stadsnet te breken. Alleen een felle lichtflits en een dronekern kunnen hem stoppen."
    );
    updateScore(10, "Je kent nu het plan van de Wolf");
    return;
  }
  const key = findItemKey(name);
  if (key && items[key]) {
    appendOutput(items[key].description);
    return;
  }
  appendOutput("Er valt niets te lezen.");
}

function handleWait() {
  if (state.location === "tramtunnel" && !state.tramSynced) {
    state.tramSynced = true;
    appendOutput("Je wacht tot tram 3 remt. Zodra hij stilstaat spring je naar het servicebordes.");
    updateScore(10, "Timing in de tramtunnel");
  } else {
    appendOutput("Je wacht een moment. De stad ademt in en uit.");
  }
}

function handleWear(target) {
  const name = normalizeTarget(target);
  const key = findItemKey(name);
  if (key === "capuchonparka") {
    if (!state.inventory.includes(key)) {
      appendOutput("Je hebt geen parka bij je.");
      return;
    }
    if (state.parkaWorn) {
      appendOutput("Je draagt de parka al.");
      return;
    }
    state.parkaWorn = true;
    appendOutput("Je trekt de capuchonparka aan; je warmtebeeld vervaagt.");
    updateScore(5, "Je bent nu onzichtbaar voor drones");
    return;
  }
  appendOutput("Dat hoef je niet te dragen.");
}

function handleRemove(target) {
  const name = normalizeTarget(target);
  const key = findItemKey(name);
  if (key === "capuchonparka") {
    if (!state.parkaWorn) {
      appendOutput("Je draagt die parka niet.");
      return;
    }
    state.parkaWorn = false;
    appendOutput("Je trekt de parka uit. De lucht voelt plots koud.");
    return;
  }
  appendOutput("Dat draag je niet.");
}

function handleThrow(target) {
  const name = normalizeTarget(target);
  if (!name) {
    appendOutput("Wat wil je gooien?");
    return;
  }
  const key = findItemKey(name);
  if (state.location === "tramtunnel" && key === "waterkanister") {
    if (!state.inventory.includes(key)) {
      appendOutput("Je hebt de kanister niet vast.");
      return;
    }
    appendOutput(
      "Je gooit een straal water op de sensors van de tram. Vonken spatten weg en het voertuig valt uit."
    );
    if (!state.tramSynced) {
      state.tramSynced = true;
      updateScore(10, "De tram is veilig gestopt");
    } else {
      state.tramSynced = true;
    }
    return;
  }
  if (state.location === "amaze" && key === "dronekern") {
    if (!state.inventory.includes(key)) {
      appendOutput("Je hebt geen dronekern om te gooien.");
      return;
    }
    if (!state.lanternLit) {
      appendOutput("Zonder lichtflits ziet de Wolf je worp aankomen.");
      return;
    }
    if (state.wolfDefeated) {
      appendOutput("De Wolf is al uitgeschakeld.");
      return;
    }
    state.wolfDefeated = true;
    appendOutput(
      "De gloeiende dronekern slaat in de generator. De Wolf flikkert weg in een regen van pixels."
    );
    updateScore(20, "Je schakelt de Wolf uit");
    return;
  }
  appendOutput("Je worp heeft geen effect.");
}

function handleAttack() {
  if (state.location !== "amaze") {
    appendOutput("Op wie wil je aanvallen?");
    return;
  }
  if (!state.lanternLit) {
    appendOutput("Je zwaait wild, maar de Wolf blijft buiten bereik.");
    return;
  }
  appendOutput("Het licht verblindt de Wolf, maar je hebt nog een dronekern nodig om hem te verstoren.");
}

function handleDrink(target) {
  const name = normalizeTarget(target);
  const key = findItemKey(name);
  if (key === "waterkanister") {
    if (!state.inventory.includes(key)) {
      appendOutput("Je hebt geen water bij je.");
      return;
    }
    appendOutput("Een slok verkoelt je keel. Je focus scherpt aan.");
    return;
  }
  appendOutput("Dat lijkt niet drinkbaar.");
}

function handleEat(target) {
  appendOutput("Je hebt nu niets eetbaars dat je wil opeten.");
}

function handleHelp() {
  appendOutput(
    "Gebruik korte Nederlandse commando's. Vooruit met noord/zuid/oost/west, onderzoek met kijk of zoek, en beheer je spullen via inventaris."
  );
}

function handleScore() {
  appendOutput(`Je score: ${state.score} punten in ${state.turns} beurten.`);
}

function handleSystemCommand(command) {
  switch (command) {
    case "bewaar":
    case "laad":
      appendOutput("Opslaan/laden is niet nodig; het spel onthoudt je huidige sessie.");
      break;
    case "herstart":
      appendOutput("Gebruik 'stop' om het spel te beëindigen en herlaad de pagina om opnieuw te beginnen.");
      break;
    case "stop":
      appendOutput("Je sluit je ogen, maar het avontuur gaat verder zodra je een nieuw commando typt.");
      break;
  }
}

function handleScream() {
  appendOutput("Je schreeuwt boven het stadslawaai uit. Een paar drones tuigen hun microfoons bij.");
}

function handlePray() {
  if (state.location === "bibliotheek") {
    appendOutput(
      "Tussen de boeken hoor je oma's stem: 'Vertrouw op de lantaarn en de kern, kleinkind.'"
    );
  } else {
    appendOutput("Je fluistert een kort gebed. Den Haag bromt instemmend.");
  }
}

function attemptDelivery() {
  if (state.packageDelivered) return;
  if (!state.inventory.includes("slimme mand")) {
    appendOutput("Zonder mand heb je niets om af te leveren.");
    return;
  }
  if (!state.wolfDefeated) {
    appendOutput("De Wolf houdt de netwerken nog gegijzeld. Oma durft het pakket niet aan te nemen.");
    return;
  }
  state.packageDelivered = true;
  appendOutput(
    "Grootmoeder opent een noodpaneel en neemt de mand aan. De stadsmuur blijft overeind dankzij jouw rit."
  );
  updateScore(20, "Missie volbracht");
}

function processCommand(rawInput) {
  const cleaned = rawInput.trim().toLowerCase();
  if (!cleaned) return;
  appendOutput(`> ${cleaned}`);
  const { verb, rest } = extractVerb(cleaned);
  const normalizedVerb = normalizeVerb(verb);
  if (!ALLOWED_VERBS.has(normalizedVerb)) {
    appendOutput("Die parser herkent dat werkwoord niet.");
    return;
  }

  if (!["help", "score"].includes(normalizedVerb)) {
    state.turns += 1;
  }

  switch (normalizedVerb) {
    case "noord":
    case "zuid":
    case "oost":
    case "west":
    case "omhoog":
    case "omlaag":
      attemptMove(normalizedVerb);
      break;
    case "naar binnen":
    case "naar buiten":
    case "klim":
      attemptMove(normalizedVerb);
      break;
    case "ga":
      handleGo(rest);
      break;
    case "kijk":
    case "bekijk":
    case "onderzoek":
      describeRoom();
      break;
    case "lees":
      handleRead(rest);
      break;
    case "zoek":
      handleSearch(rest);
      break;
    case "neem":
      handleTake(rest);
      break;
    case "laat vallen":
      handleDrop(rest);
      break;
    case "open":
      handleOpen(rest);
      break;
    case "sluit":
      appendOutput("Het sluiten heeft nu geen effect.");
      break;
    case "ontgrendel":
      handleUnlock(rest);
      break;
    case "vergrendel":
      appendOutput("Je hebt geen reden om dat te vergrendelen.");
      break;
    case "eet":
      handleEat(rest);
      break;
    case "drink":
      handleDrink(rest);
      break;
    case "draag":
      handleWear(rest);
      break;
    case "trek uit":
      handleRemove(rest);
      break;
    case "steek aan":
      handleLight(rest);
      break;
    case "doof":
      handleExtinguish(rest);
      break;
    case "duw":
    case "trek":
    case "verplaats":
      handlePush(rest);
      break;
    case "val aan":
    case "sla":
    case "dood":
    case "vecht":
      handleAttack(rest);
      break;
    case "gooi":
      handleThrow(rest);
      break;
    case "inventaris":
      handleInventory();
      break;
    case "score":
      handleScore();
      break;
    case "bewaar":
    case "laad":
    case "herstart":
    case "stop":
      handleSystemCommand(normalizedVerb);
      break;
    case "wacht":
      handleWait();
      break;
    case "help":
      handleHelp();
      break;
    case "schreeuw":
      handleScream();
      break;
    case "bid":
      handlePray();
      break;
    default:
      appendOutput("Daar weet de parser niets mee.");
  }
}

function handleGo(rest) {
  const direction = rest.trim();
  if (MULTI_WORD_VERBS.includes(direction)) {
    attemptMove(direction);
    return;
  }
  if (isDirection(direction)) {
    attemptMove(direction);
    return;
  }
  appendOutput("Waarheen wil je gaan?");
}

function bindEvents() {
  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    processCommand(inputEl.value);
    inputEl.value = "";
    inputEl.focus();
  });

  quickButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const command = button.dataset.command;
      if (!command) return;
      processCommand(command);
    });
  });
}

function startGame() {
  appendOutput("Welkom bij Roodkapje 2025. Typ 'help' voor uitleg of 'kijk' om rond te kijken.");
  describeRoom();
  inputEl.focus();
}

bindEvents();
startGame();
