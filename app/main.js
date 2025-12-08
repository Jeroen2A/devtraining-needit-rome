const storyNodes = {
  intro: {
    title: "Welkom in de HyperBieb",
    body: "De glazen deuren glijden open en Noor voelt het bonzen van haar hart. Robot-bibliothecaris Lex wijst naar een zwevend bord vol pictogrammen. Hij fluistert: <em>\"Elke route is een andere tekst. Kies bewust, los de opdrachten op en ontdek welke genres bij jou passen.\"</em>",
    highlights: [
      "Doel: ontdekken hoe fictie en non-fictie je iets anders laten voelen.",
      "Let op pictogrammen: ze komen uit Nederlandse bibliotheken.",
      "Na je tocht krijg je vragen die passen bij jouw pad."
    ],
    genreTag: "neutral",
    era: "2125 (heden)",
    theme: "Bewust kiezen welk verhaal je vormt",
    image: {
      src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
      caption: "HyperBieb-plattegrond vol genre-iconen"
    },
    choices: [
      {
        target: "padA",
        label: "Pad A – De Fluisterende Toren",
        detail: "Fantasy + Historisch + poëziepuzzel",
        tag: "fantasy"
      },
      {
        target: "padB",
        label: "Pad B – Het Neon-Labyrint",
        detail: "Sciencefiction + Detective + logboekcode",
        tag: "scifi"
      }
    ],
    reflectionKey: null
  },
  padA: {
    title: "Pad A · De Fluisterende Toren",
    body: "Een tijdsprong zuigt Noor naar 1600. Een postkoets briest, een ridder-archivaris met pruik bewaakt een toren vol gedichten. Noor voelt tegelijk nieuwsgierigheid en angst: wat als ze het verkeerde genre kiest?",
    highlights: [
      "Hoofdpersoon Noor wordt steeds beter beschreven; je leest haar gedachten.",
      "Bijfiguur ridder is vooral uiterlijk: harnas, strakke houding, voorspelbaar dapper.",
      "Let op het gedicht: onderwerp ≠ thema."
    ],
    genreTag: "fantasy",
    era: "1600 (geschiedenis)",
    theme: "Vertrouwen leren herkennen in verhalen",
    image: {
      src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
      caption: "Perkamenttoren bij maanlicht"
    },
    task: {
      type: "single",
      prompt: "Het gedicht toont een maan, een sleutel en een roos. Welke uitspraak benoemt het <strong>thema</strong>?",
      options: [
        {
          id: "A",
          text: "Het gaat letterlijk over een sleutel die een deur opent en een roos in de tuin. Dat is het thema.",
          correct: false,
          feedback: "Dat beschrijft het onderwerp: wat er gebeurt."
        },
        {
          id: "B",
          text: "Het draait om vertrouwen dat wordt gedeeld (sleutel) en later verraden (doorn van de roos).",
          correct: true,
          feedback: "Juist! Thema = verborgen boodschap over vertrouwen."
        },
        {
          id: "C",
          text: "De maan zorgt voor licht, dus het thema is nachtelijke natuur.",
          correct: false,
          feedback: "Natuur is slechts decor, geen boodschap."
        }
      ],
      success: "Lex knikt: je mag verder kiezen."
    },
    choices: [
      {
        target: "padA_c1",
        label: "C1 – Romantische Postkoets",
        detail: "Onderzoek tijdsprongen in een liefdesverhaal.",
        tag: "romance"
      },
      {
        target: "padA_c2",
        label: "C2 – Het Griezelscriptorium",
        detail: "Bepaal hoofd- en bijfiguren in horror.",
        tag: "horror"
      }
    ],
    reflectionKey: "padA"
  },
  padA_c1: {
    title: "C1 · De Romantische Postkoets",
    body: "Noor leest Isabella's dagboek. De schrijver speelt met tijd: een flashback naar een eerste ontmoeting, dan een sprong vooruit naar een duel. Noor merkt dat gevoelens niet chronologisch verteld hoeven te worden om spannend te blijven.",
    highlights: [
      "Chronologie doorbroken met flashback en tijdsprong.",
      "Hoofdpersoon Isabella verandert: van bang naar dapper.",
      "Bijfiguur koetsier vooral uiterlijk: modderige laarzen, brede schouders."
    ],
    genreTag: "romance",
    era: "18e eeuw",
    theme: "Liefde vraagt om moedige keuzes",
    image: {
      src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
      caption: "Postkoets in avondlicht"
    },
    task: {
      type: "single",
      prompt: "Welke volgorde zet de gebeurtenissen weer <strong>chronologisch</strong>?",
      options: [
        {
          id: "A",
          text: "Duel → Koetsreis → Eerste ontmoeting",
          correct: false,
          feedback: "Dat is hoe het verteld werd, niet de echte volgorde."
        },
        {
          id: "B",
          text: "Eerste ontmoeting → Koetsreis → Duel",
          correct: true,
          feedback: "Klopt! Zo breng je het verhaal terug naar en toen..."
        },
        {
          id: "C",
          text: "Koetsreis → Duel → Eerste ontmoeting",
          correct: false,
          feedback: "Dan eindig je met een flashback."
        }
      ],
      success: "Je hebt de tijdsprong ontrafeld."
    },
    choices: [
      {
        target: "final",
        label: "Terug naar de HyperBieb",
        detail: "Neem je romantische inzichten mee naar het heden.",
        tag: "neutral"
      }
    ],
    reflectionKey: "c1"
  },
  padA_c2: {
    title: "C2 · Het Griezelscriptorium",
    body: "De toren verandert in een schemerig scriptorium. Bijfiguren lijken karikaturen: een gebogen kopiist met rood gloeiende ogen. Noor moet bepalen wie echt belangrijk is om de vloek te stoppen.",
    highlights: [
      "Hoofdpersoon Noor twijfelt maar groeit in dapperheid.",
      "Bijfiguren herken je aan uiterlijk en enkele eigenschappen.",
      "Horror gebruikt spanning om je te vermaken: pure fictie."
    ],
    genreTag: "horror",
    era: "Tijdloos",
    theme: "Angst overwin je door rollen te herkennen",
    image: {
      src: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80",
      caption: "Gloeiend scriptorium met schaduwen"
    },
    task: {
      type: "single",
      prompt: "Wie is de <strong>hoofdpersoon</strong> in deze scène?",
      options: [
        {
          id: "A",
          text: "De kopiist: hij ziet er eng uit en heeft één nare eigenschap.",
          correct: false,
          feedback: "Dat is een bijfiguur met karikaturale kenmerken."
        },
        {
          id: "B",
          text: "Noor: je leest haar gedachten, twijfels en groei.",
          correct: true,
          feedback: "Juist! Hoofdpersonen hebben innerlijk en ontwikkeling."
        },
        {
          id: "C",
          text: "De ridder: hij draagt een harnas en verschijnt kort.",
          correct: false,
          feedback: "Hij helpt kort, dus bijfiguur."
        }
      ],
      success: "Je onderscheidde hoofd- en bijfiguren."
    },
    choices: [
      {
        target: "final",
        label: "Terug naar de HyperBieb",
        detail: "Je neemt griezelkennis mee naar het heden.",
        tag: "neutral"
      }
    ],
    reflectionKey: "c2"
  },
  padB: {
    title: "Pad B · Het Neon-Labyrint",
    body: "Een hologram van Jamal verwelkomt Noor in 3050. Een detective-case zweeft als data boven een sportveld. Noor moet bepalen welke delen van het logboek feiten zijn en wat duidelijk verzonnen werd om spanning op te bouwen.",
    highlights: [
      "Sciencefiction gebruikt futuristische voorwerpen (drones, hyperloops).",
      "Detective-element: bewijs zoeken via logboeken.",
      "Flashforward toont wat er misgaat als Noor alleen non-fictie kiest."
    ],
    genreTag: "scifi",
    era: "3050 (toekomst)",
    theme: "Balans tussen informatie en verbeelding",
    image: {
      src: "https://images.unsplash.com/photo-1500534310685-86b7a3240b91?auto=format&fit=crop&w=900&q=80",
      caption: "Neon doolhof met zwevende schermen"
    },
    task: {
      type: "single",
      prompt: "Het logboek beschrijft een dronewedstrijd met echte scores, maar ook een geheimzinnige tijdreis-suspect. Wat is <strong>non-fictie</strong> in dit fragment?",
      options: [
        {
          id: "A",
          text: "De exacte uitslagen tabel en uitleg van de regels.",
          correct: true,
          feedback: "Juist: bedoeld om te informeren, controleerbaar."
        },
        {
          id: "B",
          text: "Het beschreven gevoel van Noor dat de tijd stopt.",
          correct: false,
          feedback: "Dat is fictieve verbeelding."
        },
        {
          id: "C",
          text: "De vermelding dat Jamal in een wormgat valt.",
          correct: false,
          feedback: "Ook duidelijk fictie."
        }
      ],
      success: "Je herkende zakelijke tekst in sciencefiction-mix."
    },
    choices: [
      {
        target: "padB_c3",
        label: "C3 – Sportfilm Simulator",
        detail: "Onderzoek karakterontwikkeling van de coach.",
        tag: "sport"
      },
      {
        target: "padB_c4",
        label: "C4 – Western in de Wolken",
        detail: "Leg voorwerpen op de juiste historische lijn.",
        tag: "western"
      }
    ],
    reflectionKey: "padB"
  },
  padB_c3: {
    title: "C3 · Sportfilm Simulator",
    body: "Een AR-sportfilm vertraagt de tijd. De coach is de hoofdpersoon: we horen zijn gedachten, zijn angst om het team te verliezen, en zien hoe hij verandert door flashbacks van mislukkingen.",
    highlights: [
      "Hoofdpersonage = coach; bijfiguren = teamleden met uiterlijkheidsfocus.",
      "Flashbacks tonen waarom hij bang is: verleden beïnvloedt heden.",
      "Sportfilm als genre: spanning via competitie."
    ],
    genreTag: "sport",
    era: "Heden / virtueel",
    theme: "Leiderschap groeit door fouten te erkennen",
    image: {
      src: "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=900&q=80",
      caption: "Virtueel sportveld met lichtlijnen"
    },
    task: {
      type: "single",
      prompt: "Welke zin laat zien dat het <strong>karakter</strong> van de coach zich ontwikkelt?",
      options: [
        {
          id: "A",
          text: "Zijn schoenen lichten blauw op wanneer hij rent.",
          correct: false,
          feedback: "Uiterlijk detail → bijfiguurstijl."
        },
        {
          id: "B",
          text: "Hij durft de beslissende wissel te maken ondanks zijn angst om opnieuw te falen.",
          correct: true,
          feedback: "Laat innerlijk en groei zien: hoofdfiguur."
        },
        {
          id: "C",
          text: "Het team draagt zilveren helmen.",
          correct: false,
          feedback: "Oppervlakkig detail."
        }
      ],
      success: "Je zag hoe een hoofdpersoon meerdere kanten heeft."
    },
    choices: [
      {
        target: "final",
        label: "Terug naar de HyperBieb",
        detail: "Neem de sportieve inzichten mee.",
        tag: "neutral"
      }
    ],
    reflectionKey: "c3"
  },
  padB_c4: {
    title: "C4 · Western in de Wolken",
    body: "Cowboyhoeden zweven naast laserlasso's. Noor moet de juiste periode herkennen door voorwerpen in een tijdlijn te zetten. Meneer Van Tijd, een zwevende archivaris, let vooral op uiterlijke details en helpt als bijfiguur.",
    highlights: [
      "Historische clues via voorwerpen (postkoets, hyperloop).",
      "Western-genre mengen met sciencefiction geeft hybride setting.",
      "Tijdlijn laat zien hoe schrijvers met flashforwards spelen."
    ],
    genreTag: "western",
    era: "Mix 1880 ↔ 3050",
    theme: "Kennis van tijd helpt keuzes maken",
    image: {
      src: "https://images.unsplash.com/photo-1476108621677-3c620014282f?auto=format&fit=crop&w=900&q=80",
      caption: "Cowboy silhouet met neonlucht"
    },
    task: {
      type: "single",
      prompt: "Welke reeks plaatst de <strong>voorwerpen</strong> van oud naar nieuw?",
      options: [
        {
          id: "A",
          text: "Hyperloop → Stoomtrein → Postkoets",
          correct: false,
          feedback: "Die loopt achteruit."
        },
        {
          id: "B",
          text: "Postkoets → Stoomtrein → Hyperloop",
          correct: true,
          feedback: "Juist! Zo herken je de historische periode."
        },
        {
          id: "C",
          text: "Stoomtrein → Hyperloop → Postkoets",
          correct: false,
          feedback: "Plaats de postkoets eerst."
        }
      ],
      success: "Je las de tijdlijn correct."
    },
    choices: [
      {
        target: "final",
        label: "Terug naar de HyperBieb",
        detail: "Rapporteer je tijdlijn aan Lex.",
        tag: "neutral"
      }
    ],
    reflectionKey: "c4"
  },
  final: {
    title: "Terug in 2125",
    body: "Lex noteert je route en tovert de Genre-Raadselcode in de lucht. Je verzamelde letters spellen het antwoord dat past bij jouw keuzes. Gebruik de vragen hieronder om je spreekbeurt, verslag of gesprek af te ronden.",
    highlights: [
      "Vul de reflecties in om fictie vs non-fictie te vergelijken.",
      "Verbind jouw thema met het onderwerp van de scènes.",
      "Check wie hoofd- en bijfiguren waren in jouw pad."
    ],
    genreTag: "neutral",
    era: "2125",
    theme: "Reflectie maakt je verhalen sterker",
    image: {
      src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
      caption: "Noor en Lex bij het uitgangsportaal"
    },
    choices: [
      {
        target: "intro",
        label: "Herstart avontuur",
        detail: "Kies een nieuwe route en verzamel andere vragen.",
        tag: "neutral"
      }
    ],
    reflectionKey: null,
    isFinal: true
  }
};

const reflectionBank = {
  common: [
    "Beschrijf in één zin het <strong>onderwerp</strong> van jouw hele route.",
    "Wat was volgens jou het <strong>thema</strong> dat Noor ontdekte?",
    "Welke tijdsprong (flashback, flashforward of tijdsprong vooruit) vond je het meest opvallend en waarom?"
  ],
  padA: [
    "Welke voorwerpen of woorden lieten zien dat je in het verleden zat?",
    "Hoe hielp het gedicht om fictie te onderscheiden van non-fictie?"
  ],
  padB: [
    "Welke delen van het logboek waren zakelijke tekst (non-fictie) en welke niet?",
    "Wat voorspelde de flashforward en kwam dat uit?"
  ],
  c1: [
    "Leg uit waarom de schrijver koos voor een flashback in de romantische postkoets.",
    "Welke personages waren hoofdfiguren en waarom?"
  ],
  c2: [
    "Beschrijf één bijfiguur uit het scriptorium en welke eigenschap hem/haar typeert.",
    "Hoe hielp het onderscheid tussen hoofd- en bijfiguren bij het oplossen van de vloek?"
  ],
  c3: [
    "Geef een voorbeeld van de karakterontwikkeling van de coach.",
    "Welke sportfilm-elementen maakten het spannend?"
  ],
  c4: [
    "Welke voorwerpen koppelde jij aan welke historische periode?",
    "Hoe zorgde de tijdlijn voor extra spanning of informatie?"
  ]
};

const state = {
  currentNodeId: "intro",
  visited: new Set(["intro"]),
  completedTasks: new Set(),
  reflectionKeys: new Set()
};

const nodeTitle = document.getElementById("nodeTitle");
const nodeBody = document.getElementById("nodeBody");
const nodeHighlights = document.getElementById("nodeHighlights");
const nodeGenre = document.getElementById("nodeGenre");
const nodeEra = document.getElementById("nodeEra");
const nodeTheme = document.getElementById("nodeTheme");
const nodeImage = document.getElementById("nodeImage");
const nodeCaption = document.getElementById("nodeCaption");
const taskSection = document.getElementById("taskSection");
const taskPrompt = document.getElementById("taskPrompt");
const taskOptions = document.getElementById("taskOptions");
const taskFeedback = document.getElementById("taskFeedback");
const choiceButtons = document.getElementById("choiceButtons");
const choiceHint = document.getElementById("choiceHint");
const finalSection = document.getElementById("finalSection");
const reflectionList = document.getElementById("reflectionList");

function renderNode(nodeId) {
  const node = storyNodes[nodeId];
  if (!node) return;

  state.currentNodeId = nodeId;
  state.visited.add(nodeId);
  if (node.reflectionKey) {
    state.reflectionKeys.add(node.reflectionKey);
  }

  nodeTitle.textContent = node.title;
  nodeBody.innerHTML = node.body;
  nodeGenre.textContent = node.genreTag ? node.genreTag.toUpperCase() : "GENRE";
  nodeGenre.className = `badge ${node.genreTag || "neutral"}`;
  nodeEra.textContent = `Periode: ${node.era}`;
  nodeTheme.textContent = `Thema: ${node.theme}`;

  nodeImage.src = node.image?.src || "";
  nodeImage.alt = node.image?.caption || "Scènebeeld";
  nodeCaption.textContent = node.image?.caption || "";

  nodeHighlights.innerHTML = "";
  node.highlights?.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = item;
    nodeHighlights.appendChild(li);
  });

  const taskComplete = state.completedTasks.has(nodeId);
  if (node.task) {
    taskSection.hidden = false;
    taskPrompt.innerHTML = node.task.prompt;
    taskFeedback.textContent = taskComplete ? node.task.success : "";
    taskOptions.innerHTML = "";
    node.task.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.textContent = opt.text;
      if (taskComplete) {
        btn.disabled = true;
        if (opt.correct) btn.classList.add("correct");
      } else {
        btn.addEventListener("click", () => handleTaskAnswer(nodeId, opt));
      }
      taskOptions.appendChild(btn);
    });
  } else {
    taskSection.hidden = true;
  }

  renderChoices(node);
  finalSection.hidden = !node.isFinal;
  if (node.isFinal) {
    buildReflectionList();
  }
}

function handleTaskAnswer(nodeId, option) {
  const node = storyNodes[nodeId];
  const buttons = taskOptions.querySelectorAll("button");
  buttons.forEach((btn) => (btn.disabled = true));

  if (option.correct) {
    taskFeedback.textContent = option.feedback + " " + (node.task.success || "");
    state.completedTasks.add(nodeId);
    buttons.forEach((btn, idx) => {
      if (node.task.options[idx].correct) {
        btn.classList.add("correct");
      }
    });
    renderChoices(node);
  } else {
    taskFeedback.textContent = option.feedback + " Probeer nog eens.";
    buttons.forEach((btn, idx) => {
      if (node.task.options[idx].text === option.text) {
        btn.classList.add("incorrect");
      }
    });
    buttons.forEach((btn) => (btn.disabled = false));
  }
}

function renderChoices(node) {
  choiceButtons.innerHTML = "";
  const hasTask = Boolean(node.task);
  const taskComplete = state.completedTasks.has(state.currentNodeId);

  if (!node.choices || node.choices.length === 0) {
    choiceHint.textContent = "Geen keuzes beschikbaar.";
    return;
  }

  node.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.innerHTML = `<strong>${choice.label}</strong><br><small>${choice.detail}</small>`;
    btn.disabled = hasTask && !taskComplete;
    btn.addEventListener("click", () => {
      renderNode(choice.target);
    });
    choiceButtons.appendChild(btn);
  });

  if (hasTask && !taskComplete) {
    choiceHint.textContent = "Beantwoord eerst de opdracht om verder te reizen.";
  } else {
    choiceHint.textContent = node.isFinal ? "Kies om opnieuw te beginnen." : "Kies een pad. Elke route levert andere reflectievragen op.";
  }
}

function buildReflectionList() {
  reflectionList.innerHTML = "";
  const questions = [...reflectionBank.common];
  state.reflectionKeys.forEach((key) => {
    const list = reflectionBank[key];
    if (list) {
      questions.push(...list);
    }
  });

  questions.forEach((question, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "reflection-item";
    const label = document.createElement("label");
    label.innerHTML = `${index + 1}. ${question}`;
    const textarea = document.createElement("textarea");
    textarea.placeholder = "Schrijf je antwoord...";
    wrapper.append(label, textarea);
    reflectionList.appendChild(wrapper);
  });
}

renderNode("intro");
