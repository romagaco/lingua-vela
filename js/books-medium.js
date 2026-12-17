/**
 * LinguaVela — Medium / Intermediate Readings Module (js/books-medium.js)
 * 5 engaging Intermediate (B1–B2) readings with structured sections, optional Spanish
 * translation toggle, 8 vocabulary items, and 6 comprehension questions each.
 */

window.LINGUAVELA_MEDIUM_BOOKS = [
  {
    id: "coffee-shop-freelancer",
    level: "medium",
    image: "../resources/BooksIcons/cover_corner_cafe.svg",
    imageAlt: {
      es: "Mesa de madera en una cafetería acogedora con una laptop abierta, una taza de café latte y luces cálidas.",
      en: "A wooden table in a cozy corner café with an open laptop, a latte cup, and warm pendant lights.",
    },
    title: {
      es: "Working from a Corner Café",
      en: "Working from a Corner Café",
    },
    subtitle: {
      es: "Trabajo remoto, concentración profunda y pequeños hábitos productivos (Nivel intermedio)",
      en: "Remote work, deep focus, and practical daily routines (Intermediate)",
    },
    readTime: { es: "7 min de lectura", en: "7 min read" },
    paragraphs: [
      {
        heading: "1. Choosing the Right Environment",
        en: "When Nora first started working remotely as a graphic designer, she thought working from her bedroom would feel like a permanent vacation. Within two weeks, however, she realized that staying in the same room all day blurred the line between work and rest. That is when she discovered Harbor Roast, a quiet corner café three blocks from her apartment.",
        es: "Cuando Nora empezó a trabajar de forma remota como diseñadora gráfica, pensó que trabajar desde su dormitorio se sentiría como unas vacaciones permanentes. Sin embargo, en dos semanas se dio cuenta de que quedarse en la misma habitación todo el día borraba la frontera entre el trabajo y el descanso. Fue entonces cuando descubrió Harbor Roast, una cafetería tranquila a tres cuadras de su apartamento.",
      },
      {
        heading: "2. The Rhythm of Deep Work",
        en: "At 8:30 every Tuesday and Thursday morning, Nora claims a wooden table near the window, orders an oat-milk latte, and sets a clear target before opening her inbox. Instead of checking messages constantly, she works in focused fifty-minute sprints followed by ten-minute breaks. Surprisingly, the gentle hum of espresso machines and quiet conversations actually helps her concentrate better than complete silence.",
        es: "Cada martes y jueves a las 8:30 de la mañana, Nora elige una mesa de madera cerca de la ventana, pide un latte con leche de avena y fija una meta clara antes de abrir su bandeja de entrada. En lugar de revisar mensajes constantemente, trabaja en bloques enfocados de cincuenta minutos seguidos de descansos de diez minutos. Sorprendentemente, el suave murmullo de las máquinas de espresso y las conversaciones tranquilas la ayudan a concentrarse mejor que el silencio absoluto.",
      },
      {
        heading: "3. Unwritten Café Etiquette",
        en: "Working in a public space also comes with unspoken rules. Nora always asks whether there is a time limit on Wi-Fi, orders something every couple of hours, and avoids taking loud video calls when the café gets crowded. She keeps her charger cords neatly tucked under her chair so nobody trips over them.",
        es: "Trabajar en un espacio público también conlleva reglas no escritas. Nora siempre pregunta si hay un límite de tiempo para el Wi-Fi, pide algo cada par de horas y evita hacer videollamadas ruidosas cuando la cafetería se llena. Mantiene los cables de su cargador bien acomodados debajo de la silla para que nadie tropiece con ellos.",
      },
      {
        heading: "4. Unexpected Human Connections",
        en: "Over several months, Nora stopped feeling like an isolated freelancer. She began exchanging brief greetings with the barista, who remembered her exact coffee order, and with a retired architect who sketched bridges at the next table. Those five-minute chats reminded her that community does not require a corporate office.",
        es: "Con el paso de varios meses, Nora dejó de sentirse como una trabajadora independiente aislada. Empezó a intercambiar breves saludos con el barista, que recordaba su pedido exacto de café, y con un arquitecto jubilado que dibujaba puentes en la mesa de al lado. Esas charlas de cinco minutos le recordaron que la comunidad no requiere una oficina corporativa.",
      },
      {
        heading: "5. Closing the Laptop on Time",
        en: "The biggest lesson Nora learned was knowing when to pack up. By 1:00 p.m., she saves her design files, writes a short list of tomorrow's priorities, and walks home in the fresh air. Creating a physical transition between her workspace and her living space gave her both higher productivity and calmer evenings.",
        es: "La mayor lección que aprendió Nora fue saber cuándo guardar todo. A la 1:00 p.m., guarda sus archivos de diseño, escribe una breve lista de las prioridades del día siguiente y camina a casa al aire libre. Crear una transición física entre su espacio de trabajo y su hogar le dio mayor productividad y tardes más tranquilas.",
      },
    ],
    vocab: [
      { word: "blur the line", meaning: { es: "borrar la frontera entre dos cosas", en: "make the boundary unclear" } },
      { word: "inbox", meaning: { es: "bandeja de entrada", en: "folder for incoming emails" } },
      { word: "sprint", meaning: { es: "bloque intenso de trabajo", en: "short, focused burst of effort" } },
      { word: "gentle hum", meaning: { es: "murmullo / zumbido suave", en: "soft, steady background sound" } },
      { word: "unspoken rules", meaning: { es: "reglas no escritas", en: "social expectations not stated aloud" } },
      { word: "trip over", meaning: { es: "tropezar con", en: "stumble because of an obstacle" } },
      { word: "freelancer", meaning: { es: "trabajador independiente", en: "self-employed professional" } },
      { word: "transition", meaning: { es: "transición / cambio", en: "process of moving from one state to another" } },
    ],
    questions: [
      {
        prompt: {
          es: "Why did Nora stop working from her bedroom every day?",
          en: "Why did Nora stop working from her bedroom every day?",
        },
        options: [
          "Her internet stopped working permanently",
          "It blurred the line between work and rest",
          "Her boss required her to move to another city",
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! Quedarse todo el día en su dormitorio borraba la frontera entre el trabajo y el descanso.",
          en: "Correct! Staying in the same room all day blurred the line between work and rest.",
        },
      },
      {
        prompt: {
          es: "How does Nora structure her focused work sessions?",
          en: "How does Nora structure her focused work sessions?",
        },
        options: [
          "Fifty-minute sprints with ten-minute breaks",
          "Three-hour sessions with no breaks",
          "Checking email every five minutes",
        ],
        correct: 0,
        feedback: {
          es: "¡Bien! Trabaja en bloques de 50 minutos con descansos de 10 minutos.",
          en: "Well done! She works in fifty-minute sprints followed by ten-minute breaks.",
        },
      },
      {
        prompt: {
          es: "What helps Nora concentrate better than complete silence?",
          en: "What helps Nora concentrate better than complete silence?",
        },
        options: [
          "Loud rock music",
          "The gentle hum of espresso machines and quiet conversations",
          "Watching television while designing",
        ],
        correct: 1,
        feedback: {
          es: "¡Exacto! El murmullo suave de las máquinas de café y las conversaciones tranquilas la ayudan a concentrarse.",
          en: "Exactly! The gentle hum of espresso machines and quiet conversations help her focus.",
        },
      },
      {
        prompt: {
          es: "Which habit is part of Nora's café etiquette?",
          en: "Which habit is part of Nora's café etiquette?",
        },
        options: [
          "Taking loud video calls during rush hour",
          "Spreading cables across the walkway",
          "Ordering every couple of hours and tucking her cords neatly",
        ],
        correct: 2,
        feedback: {
          es: "¡Correcto! Pide algo periódicamente y mantiene sus cables recogidos debajo de la silla.",
          en: "Correct! She orders regularly and keeps her charger cords neatly tucked away.",
        },
      },
      {
        prompt: {
          es: "Who sketches bridges at the table next to Nora?",
          en: "Who sketches bridges at the table next to Nora?",
        },
        options: ["A retired architect", "A high school student", "A software engineer"],
        correct: 0,
        feedback: {
          es: "¡Muy bien! Es un arquitecto jubilado («retired architect»).",
          en: "Well done! A retired architect sketches bridges at the next table.",
        },
      },
      {
        prompt: {
          es: "What does Nora do right before leaving the café at 1:00 p.m.?",
          en: "What does Nora do right before leaving the café at 1:00 p.m.?",
        },
        options: [
          "Deletes her notes",
          "Saves her files and lists tomorrow's priorities",
          "Orders three more coffees",
        ],
        correct: 1,
        feedback: {
          es: "¡Perfecto! Guarda sus archivos y anota las prioridades del día siguiente.",
          en: "Perfect! She saves her design files and writes a short list of tomorrow's priorities.",
        },
      },
    ],
  },
  {
    id: "solo-train-trip",
    level: "medium",
    image: "../resources/BooksIcons/cover_coastal_train.svg",
    imageAlt: {
      es: "Un tren de pasajeros moderno cruzando un puente costero sobre el océano al atardecer.",
      en: "A modern passenger train crossing a coastal viaduct bridge over the ocean at sunset.",
    },
    title: {
      es: "A Weekend Train Across the Coast",
      en: "A Weekend Train Across the Coast",
    },
    subtitle: {
      es: "Viajar despacio, conversar con desconocidos y mirar el paisaje por la ventana (Nivel intermedio)",
      en: "Slow travel, spontaneous conversations, and coastal views from a window seat (Intermediate)",
    },
    readTime: { es: "7 min de lectura", en: "7 min read" },
    paragraphs: [
      {
        heading: "1. Choosing the Scenic Route",
        en: "Most people fly between Bayview and Port Harbor because the flight takes barely fifty minutes. Yet Carlos decided to book a four-hour coastal train ticket instead. He wanted a weekend without airport security lines, cramped overhead bins, or the rush of checking boarding passes on a glowing phone screen.",
        es: "La mayoría de la gente vuela entre Bayview y Port Harbor porque el vuelo dura apenas cincuenta minutos. Sin embargo, Carlos decidió reservar un boleto de tren costero de cuatro horas. Quería un fin de semana sin filas de seguridad en el aeropuerto, compartimentos apretados ni la prisa de revisar pases de abordar en la pantalla del teléfono.",
      },
      {
        heading: "2. Leaving the City Behind",
        en: "When the silver train glided out of Platform 6, gray apartment buildings quickly gave way to green hills, orchards, and narrow country roads. After forty minutes, the tracks curved sharply and the Pacific Ocean suddenly filled the wide window. Sunlight sparkled across the waves while seabirds drifted beside the cliffs.",
        es: "Cuando el tren plateado salió suavemente del andén 6, los edificios grises de apartamentos pronto dieron paso a colinas verdes, huertos y caminos rurales estrechos. Después de cuarenta minutos, las vías giraron bruscamente y el océano Pacífico llenó de repente la amplia ventana. La luz del sol brillaba sobre las olas mientras las aves marinas planeaban junto a los acantilados.",
      },
      {
        heading: "3. Stories in the Dining Car",
        en: "Halfway through the journey, Carlos walked to the dining car for a cup of hot tea and a warm sandwich. Across the booth sat an elderly botanist named Helen who was traveling to photograph rare coastal wildflowers. They spent an hour comparing favorite hiking trails, regional foods, and small towns worth visiting.",
        es: "A mitad del trayecto, Carlos caminó hasta el vagón restaurante para pedir una taza de té caliente y un sándwich tibio. Frente a él en la mesa se sentaba una botánica mayor llamada Helen que viajaba para fotografiar flores silvestres costeras poco comunes. Pasaron una hora comparando senderos favoritos, comidas regionales y pequeños pueblos que valía la pena visitar.",
      },
      {
        heading: "4. Unplugged Reflection",
        en: "Because the mobile signal faded whenever the train passed through coastal tunnels, Carlos put his phone in airplane mode and opened a small leather notebook. Without notifications interrupting his thoughts, he sketched a rough itinerary for his trip and wrote down several ideas for a personal project he had been postponing for months.",
        es: "Como la señal móvil se debilitaba cada vez que el tren pasaba por túneles costeros, Carlos puso su teléfono en modo avión y abrió una pequeña libreta de cuero. Sin notificaciones interrumpiendo sus pensamientos, trazó un itinerario aproximado para su viaje y anotó varias ideas para un proyecto personal que había estado posponiendo durante meses.",
      },
      {
        heading: "5. Arriving Refreshed",
        en: "By the time the train pulled into Port Harbor just before sunset, Carlos felt strangely rested rather than exhausted. He realized that how you travel shapes how you arrive. Sometimes the slower journey is not wasted time—it is the first chapter of the vacation itself.",
        es: "Para cuando el tren llegó a Port Harbor justo antes del atardecer, Carlos se sentía extrañamente descansado en lugar de agotado. Se dio cuenta de que la forma en que viajas moldea la forma en que llegas. A veces el viaje más lento no es tiempo perdido: es el primer capítulo de las vacaciones.",
      },
    ],
    vocab: [
      { word: "scenic route", meaning: { es: "ruta panorámica", en: "path with beautiful views" } },
      { word: "cramped", meaning: { es: "apretado / con poco espacio", en: "uncomfortably small or crowded" } },
      { word: "platform", meaning: { es: "andén de tren", en: "raised area where passengers board trains" } },
      { word: "dining car", meaning: { es: "vagón restaurante", en: "train car where meals are served" } },
      { word: "botanist", meaning: { es: "botánico/a (experto en plantas)", en: "scientist who studies plants" } },
      { word: "fade", meaning: { es: "desvanecerse / debilitarse", en: "gradually grow weaker" } },
      { word: "itinerary", meaning: { es: "itinerario / plan de viaje", en: "planned route or schedule" } },
      { word: "postpone", meaning: { es: "posponer / aplazar", en: "delay to a later time" } },
    ],
    questions: [
      {
        prompt: {
          es: "Why did Carlos choose the four-hour train instead of a fifty-minute flight?",
          en: "Why did Carlos choose the four-hour train instead of a fifty-minute flight?",
        },
        options: [
          "Flights were canceled due to snow",
          "He wanted to avoid airport stress and enjoy a slower trip",
          "He was afraid of bridges",
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! Quería evitar las filas y el apuro del aeropuerto y disfrutar un viaje más tranquilo.",
          en: "Correct! He wanted a weekend without airport lines and rush.",
        },
      },
      {
        prompt: {
          es: "From which platform did Carlos's train depart?",
          en: "From which platform did Carlos's train depart?",
        },
        options: ["Platform 2", "Platform 6", "Platform 12"],
        correct: 1,
        feedback: {
          es: "¡Bien! El tren salió del andén 6 («Platform 6»).",
          en: "Well done! The train glided out of Platform 6.",
        },
      },
      {
        prompt: {
          es: "Who did Carlos meet in the dining car?",
          en: "Who did Carlos meet in the dining car?",
        },
        options: [
          "A train conductor from Europe",
          "A botanist named Helen traveling to photograph wildflowers",
          "His former college roommate",
        ],
        correct: 1,
        feedback: {
          es: "¡Exacto! Conoció a Helen, una botánica que iba a fotografiar flores silvestres.",
          en: "Exactly! He met Helen, an elderly botanist photographing coastal wildflowers.",
        },
      },
      {
        prompt: {
          es: "Why did Carlos put his phone in airplane mode?",
          en: "Why did Carlos put his phone in airplane mode?",
        },
        options: [
          "Because the battery died",
          "Because the signal faded in coastal tunnels",
          "Because the conductor asked him to",
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! La señal se debilitaba en los túneles costeros, así que decidió desconectarse.",
          en: "Correct! Mobile signal faded through the coastal tunnels.",
        },
      },
      {
        prompt: {
          es: "What did Carlos write in his leather notebook?",
          en: "What did Carlos write in his leather notebook?",
        },
        options: [
          "A grocery list and tax numbers",
          "A rough itinerary and ideas for a personal project",
          "A formal complaint to the railway",
        ],
        correct: 1,
        feedback: {
          es: "¡Muy bien! Escribió un itinerario aproximado e ideas para un proyecto personal.",
          en: "Well done! He sketched a rough itinerary and wrote ideas for a personal project.",
        },
      },
      {
        prompt: {
          es: "What is the main lesson Carlos discovers at the end of the ride?",
          en: "What is the main lesson Carlos discovers at the end of the ride?",
        },
        options: [
          "Flying is always superior to trains",
          "How you travel shapes how you arrive",
          "Long trips are always exhausting",
        ],
        correct: 1,
        feedback: {
          es: "¡Perfecto! Comprendió que la forma en que viajas transforma cómo llegas.",
          en: "Perfect! He realized that how you travel shapes how you arrive.",
        },
      },
    ],
  },
  {
    id: "community-farmers-market",
    level: "medium",
    image: "../resources/BooksIcons/cover_farmers_market.svg",
    imageAlt: {
      es: "Un puesto de mercado local con toldo verde y blanco, pizarra de productos frescos y cajas de frutas y verduras.",
      en: "A local farmers market stall with a green-and-white canopy, chalkboard sign, and crates of fresh produce.",
    },
    title: {
      es: "How a Local Farmers Market Works",
      en: "How a Local Farmers Market Works",
    },
    subtitle: {
      es: "Pequeños productores, cosechas de temporada y economía comunitaria (Nivel intermedio)",
      en: "Small growers, seasonal harvests, and the economics of local food (Intermediate)",
    },
    readTime: { es: "7 min de lectura", en: "7 min read" },
    paragraphs: [
      {
        heading: "1. Before the Sun Comes Up",
        en: "By the time shoppers arrive at the Saturday farmers market at nine o'clock, the vendors have already been awake for hours. Farmers load wooden crates of spinach, strawberries, and fresh eggs into delivery vans before dawn. Setting up tents, folding tables, scales, and handwritten price signs requires teamwork and careful timing.",
        es: "Para cuando los compradores llegan al mercado de agricultores el sábado a las nueve, los vendedores ya llevan horas despiertos. Los agricultores cargan cajas de madera con espinacas, fresas y huevos frescos en furgonetas antes del amanecer. Armar toldos, mesas plegables, balanzas y letreros escritos a mano requiere trabajo en equipo y buena coordinación.",
      },
      {
        heading: "2. Eating with the Seasons",
        en: "Unlike a large supermarket that imports out-of-season fruit from thousands of miles away, a local market reflects the calendar. In spring, stalls overflow with asparagus, peas, and sweet berries. In autumn, tables shift toward pumpkins, crisp apples, and roasted chestnuts. Shoppers quickly learn that seasonal produce is not only fresher—it usually tastes far richer.",
        es: "A diferencia de un gran supermercado que importa fruta fuera de temporada desde miles de kilómetros, un mercado local refleja el calendario. En primavera, los puestos rebosan de espárragos, guisantes y bayas dulces. En otoño, las mesas cambian hacia calabazas, manzanas crujientes y castañas asadas. Los compradores pronto aprenden que los productos de temporada no solo son más frescos: suelen tener mucho más sabor.",
      },
      {
        heading: "3. Direct Conversations, Real Transparency",
        en: "One of the biggest advantages of buying directly from growers is the ability to ask questions. You can find out when the honey was harvested, how the sourdough bread was fermented, or which cooking method works best for an unfamiliar vegetable. That direct relationship builds trust that printed supermarket labels rarely match.",
        es: "Una de las mayores ventajas de comprar directamente a los productores es poder hacer preguntas. Puedes averiguar cuándo se cosechó la miel, cómo se fermentó el pan de masa madre o qué método de cocción funciona mejor para una verdura desconocida. Esa relación directa construye una confianza que las etiquetas impresas rara vez igualan.",
      },
      {
        heading: "4. Keeping Value Inside the Community",
        en: "Farmers markets also play a vital economic role. When shoppers spend money at a local stall, a much larger share of every dollar stays with the producer instead of going to middlemen and long-distance shipping companies. Those growers then spend their earnings at nearby repair shops, bakeries, and hardware stores, strengthening the entire neighborhood.",
        es: "Los mercados locales también desempeñan un papel económico vital. Cuando los compradores gastan dinero en un puesto local, una parte mucho mayor de cada dólar se queda con el productor en lugar de ir a intermediarios y empresas de transporte de larga distancia. Esos productores luego gastan sus ingresos en talleres, panaderías y ferreterías cercanas, fortaleciendo a todo el vecindario.",
      },
      {
        heading: "5. Smart Tips for First-Time Visitors",
        en: "Experienced market shoppers follow three simple habits: bring reusable cloth bags, carry small cash bills in case a card reader loses signal, and walk through the entire market once before buying so you can compare quality and prices. Arrive early for the best selection, or visit in the final hour when some farmers offer discounts so they do not have to haul unsold boxes home.",
        es: "Los compradores experimentados siguen tres hábitos sencillos: llevar bolsas de tela reutilizables, traer billetes pequeños por si falla la señal del lector de tarjetas y recorrer todo el mercado una vez antes de comprar para comparar calidad y precios. Llega temprano para la mejor selección, o visita en la última hora cuando algunos agricultores ofrecen descuentos para no cargar cajas sin vender de regreso.",
      },
    ],
    vocab: [
      { word: "vendor", meaning: { es: "vendedor / puestero", en: "person or business selling goods" } },
      { word: "before dawn", meaning: { es: "antes del amanecer", en: "before sunrise" } },
      { word: "out-of-season", meaning: { es: "fuera de temporada", en: "not naturally grown at that time of year" } },
      { word: "harvested", meaning: { es: "cosechado", en: "gathered from crops or hives" } },
      { word: "middlemen", meaning: { es: "intermediarios", en: "people who buy and resell between producer and buyer" } },
      { word: "reusable", meaning: { es: "reutilizable", en: "able to be used again" } },
      { word: "haul", meaning: { es: "cargar / transportar algo pesado", en: "carry or pull with effort" } },
      { word: "transparency", meaning: { es: "transparencia / claridad", en: "openness and honesty about practices" } },
    ],
    questions: [
      {
        prompt: {
          es: "When do farmers load their delivery vans for the Saturday market?",
          en: "When do farmers load their delivery vans for the Saturday market?",
        },
        options: ["At noon", "Before dawn", "Right after lunch"],
        correct: 1,
        feedback: {
          es: "¡Correcto! Cargan sus furgonetas antes del amanecer («before dawn»).",
          en: "Correct! Farmers load their vans before dawn.",
        },
      },
      {
        prompt: {
          es: "How does a farmers market differ from a large supermarket?",
          en: "How does a farmers market differ from a large supermarket?",
        },
        options: [
          "It only sells frozen meals",
          "It reflects seasonal harvests rather than importing out-of-season fruit",
          "It never accepts cash",
        ],
        correct: 1,
        feedback: {
          es: "¡Bien! El mercado local refleja el calendario y las cosechas de temporada.",
          en: "Well done! A farmers market reflects the seasons instead of importing out-of-season fruit.",
        },
      },
      {
        prompt: {
          es: "What builds strong trust between shoppers and growers?",
          en: "What builds strong trust between shoppers and growers?",
        },
        options: [
          "Direct conversations and asking questions",
          "Bright plastic packaging",
          "Television commercials",
        ],
        correct: 0,
        feedback: {
          es: "¡Exacto! Hablar directamente con quienes cultivan o producen los alimentos genera confianza.",
          en: "Exactly! Direct conversations with growers build real trust.",
        },
      },
      {
        prompt: {
          es: "Why do farmers markets strengthen the local economy?",
          en: "Why do farmers markets strengthen the local economy?",
        },
        options: [
          "More money stays with producers and circulates in nearby local businesses",
          "They eliminate the need for farms",
          "They only sell imported luxury items",
        ],
        correct: 0,
        feedback: {
          es: "¡Correcto! Más dinero queda con los productores y circula en negocios del vecindario.",
          en: "Correct! A larger share stays with producers who spend it in the local community.",
        },
      },
      {
        prompt: {
          es: "Why is it useful to carry small cash bills at a farmers market?",
          en: "Why is it useful to carry small cash bills at a farmers market?",
        },
        options: [
          "Because card readers can sometimes lose signal",
          "Because banks are closed on Tuesdays",
          "Because prices are always over $500",
        ],
        correct: 0,
        feedback: {
          es: "¡Muy bien! Es útil en caso de que el lector de tarjetas pierda señal.",
          en: "Well done! It helps in case a card reader loses signal.",
        },
      },
      {
        prompt: {
          es: "Why might some farmers offer discounts during the final hour?",
          en: "Why might some farmers offer discounts during the final hour?",
        },
        options: [
          "So they do not have to haul unsold boxes back home",
          "Because they forgot their scales",
          "Because the market stays open all night",
        ],
        correct: 0,
        feedback: {
          es: "¡Perfecto! Así evitan tener que cargar de regreso cajas sin vender.",
          en: "Perfect! Discounts help them avoid hauling unsold boxes back home.",
        },
      },
    ],
  },
  {
    id: "learning-a-second-language",
    level: "medium",
    image: "../resources/BooksIcons/cover_daily_reading.svg",
    imageAlt: {
      es: "Un libro abierto sobre un fondo verde esmeralda con un marcapáginas dorado y destellos de luz.",
      en: "An open book against an emerald background with a golden bookmark and glowing sparkles.",
    },
    title: {
      es: "The Quiet Power of Daily Reading",
      en: "The Quiet Power of Daily Reading",
    },
    subtitle: {
      es: "Cómo quince minutos diarios de lectura transforman tu fluidez en inglés (Nivel intermedio)",
      en: "How fifteen minutes of daily reading transforms your English fluency (Intermediate)",
    },
    readTime: { es: "7 min de lectura", en: "7 min read" },
    paragraphs: [
      {
        heading: "1. Beyond Memorizing Word Lists",
        en: "Many language learners spend months copying long lists of isolated vocabulary words into flashcards, only to freeze when they hear those same words in a real conversation. The problem is rarely a lack of effort; it is a lack of context. Our brains are wired to remember stories, emotions, and patterns—not disconnected translations.",
        es: "Muchos estudiantes de idiomas pasan meses copiando largas listas de palabras aisladas en tarjetas, solo para quedarse en blanco cuando escuchan esas mismas palabras en una conversación real. El problema rara vez es falta de esfuerzo; es falta de contexto. Nuestro cerebro está diseñado para recordar historias, emociones y patrones, no traducciones desconectadas.",
      },
      {
        heading: "2. The Sweet Spot of Comprehensible Input",
        en: "Linguists often talk about comprehensible input: reading or listening to material where you already understand roughly eighty-five to ninety-five percent of the words. When a text is too hard, you stop every sentence to check a dictionary and lose momentum. When it sits in that comfortable sweet spot, your brain naturally guesses new words from the surrounding clues.",
        es: "Los lingüistas suelen hablar del «input comprensible»: leer o escuchar material del que ya entiendes aproximadamente entre el ochenta y cinco y el noventa y cinco por ciento de las palabras. Cuando un texto es demasiado difícil, te detienes en cada oración a buscar en el diccionario y pierdes el ritmo. Cuando está en ese punto ideal, tu cerebro deduce nuevas palabras de forma natural por las pistas del contexto.",
      },
      {
        heading: "3. Absorbing Grammar Without Stress",
        en: "Something remarkable happens after you read in English for fifteen minutes every day for a few months. You begin to notice which prepositions sound natural together, how verb tenses shift inside a narrative, and how writers connect contrasting ideas with words like 'however' or 'although.' Instead of translating grammar rules mechanically in your head, you develop an intuitive feel for the language.",
        es: "Algo notable ocurre después de leer en inglés quince minutos al día durante unos meses. Empiezas a notar qué preposiciones suenan naturales juntas, cómo cambian los tiempos verbales dentro de una historia y cómo los escritores conectan ideas opuestas con palabras como «however» o «although». En lugar de traducir reglas gramaticales mecánicamente, desarrollas una intuición real del idioma.",
      },
      {
        heading: "4. Letting Go of Perfection",
        en: "A common trap for intermediate learners is believing they must understand every single word before turning the page. In truth, even native speakers skip over unfamiliar terms while reading novels and rely on the bigger picture. Give yourself permission to look up only the words that appear repeatedly or block the main idea of a paragraph.",
        es: "Una trampa común para los estudiantes intermedios es creer que deben entender absolutamente cada palabra antes de pasar la página. En realidad, incluso los hablantes nativos pasan por alto términos poco familiares al leer novelas y se apoyan en la idea general. Date permiso de buscar solo las palabras que aparecen repetidamente o que impiden entender la idea principal.",
      },
      {
        heading: "5. Making It a Sustainable Habit",
        en: "Consistency always beats occasional marathons. Reading for fifteen minutes with your morning coffee or right before bed is far more effective than studying for three exhausting hours once a month. Pick topics you genuinely care about—travel, cooking, technology, or biographies—and reading in English stops feeling like homework and starts feeling like curiosity.",
        es: "La constancia siempre supera a los maratones ocasionales. Leer quince minutos con tu café matutino o justo antes de dormir es mucho más efectivo que estudiar tres horas agotadoras una vez al mes. Elige temas que realmente te interesen —viajes, cocina, tecnología o biografías— y leer en inglés dejará de sentirse como tarea para convertirse en curiosidad.",
      },
    ],
    vocab: [
      { word: "freeze", meaning: { es: "quedarse en blanco / paralizarse", en: "stop suddenly due to nervousness" } },
      { word: "context", meaning: { es: "contexto", en: "surrounding words and situation" } },
      { word: "sweet spot", meaning: { es: "punto ideal / equilibrio perfecto", en: "ideal level for best results" } },
      { word: "momentum", meaning: { es: "impulso / ritmo", en: "forward speed and flow" } },
      { word: "intuitive feel", meaning: { es: "intuición natural", en: "natural sense without conscious effort" } },
      { word: "bigger picture", meaning: { es: "panorama general", en: "overall meaning rather than tiny details" } },
      { word: "consistency", meaning: { es: "constancia / regularidad", en: "doing something steadily over time" } },
      { word: "sustainable", meaning: { es: "sostenible / fácil de mantener", en: "able to be maintained long-term" } },
    ],
    questions: [
      {
        prompt: {
          es: "Why do learners often forget words memorized from isolated lists?",
          en: "Why do learners often forget words memorized from isolated lists?",
        },
        options: [
          "Because flashcards are illegal",
          "Because isolated lists lack context, stories, and patterns",
          "Because English only has 200 words",
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! Nuestro cerebro recuerda historias y patrones, no palabras aisladas sin contexto.",
          en: "Correct! Our brains remember stories and patterns far better than disconnected lists.",
        },
      },
      {
        prompt: {
          es: "In comprehensible input, roughly how much of the text should you already understand?",
          en: "In comprehensible input, roughly how much of the text should you already understand?",
        },
        options: ["20% to 30%", "50% to 60%", "85% to 95%"],
        correct: 2,
        feedback: {
          es: "¡Bien! El punto ideal es comprender entre el 85 % y el 95 % del texto.",
          en: "Well done! The sweet spot is roughly 85% to 95% comprehension.",
        },
      },
      {
        prompt: {
          es: "What happens if a reading text is much too difficult?",
          en: "What happens if a reading text is much too difficult?",
        },
        options: [
          "You stop every sentence to check a dictionary and lose momentum",
          "You instantly become fluent overnight",
          "You never need to learn new vocabulary",
        ],
        correct: 0,
        feedback: {
          es: "¡Exacto! Detenerse en cada oración rompe el ritmo de lectura.",
          en: "Exactly! Stopping every sentence makes you lose momentum.",
        },
      },
      {
        prompt: {
          es: "Which words should you look up while reading for pleasure?",
          en: "Which words should you look up while reading for pleasure?",
        },
        options: [
          "Every single word on the page",
          "Only words that repeat often or block the main idea",
          "Never look up any word ever",
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! Busca solo las palabras que se repiten o bloquean la idea principal.",
          en: "Correct! Look up only repeated words or those that block the main idea.",
        },
      },
      {
        prompt: {
          es: "According to the reading, what beats occasional three-hour study marathons?",
          en: "According to the reading, what beats occasional three-hour study marathons?",
        },
        options: [
          "Fifteen minutes of consistent daily reading",
          "Studying only once every six months",
          "Memorizing the dictionary alphabetically",
        ],
        correct: 0,
        feedback: {
          es: "¡Muy bien! Quince minutos diarios constantes son mucho más efectivos.",
          en: "Well done! Consistent fifteen-minute daily reading beats rare marathons.",
        },
      },
      {
        prompt: {
          es: "How can you make reading in English feel like curiosity instead of homework?",
          en: "How can you make reading in English feel like curiosity instead of homework?",
        },
        options: [
          "Choose topics you genuinely care about",
          "Only read boring legal contracts",
          "Read without ever taking breaks",
        ],
        correct: 0,
        feedback: {
          es: "¡Perfecto! Elegir temas que realmente te interesen convierte la práctica en curiosidad.",
          en: "Perfect! Picking topics you genuinely enjoy makes reading feel like curiosity.",
        },
      },
    ],
  },
  {
    id: "smart-personal-budget",
    level: "medium",
    image: "../resources/BooksIcons/cover_calm_budget.svg",
    imageAlt: {
      es: "Una libreta de presupuesto con barras de progreso y un frasco de ahorros con monedas y un brote verde.",
      en: "A budget notebook with progress bars beside a savings jar filled with coins and a green sprout.",
    },
    title: {
      es: "Building a Calm Monthly Budget",
      en: "Building a Calm Monthly Budget",
    },
    subtitle: {
      es: "Claridad financiera sin culpa: necesidades, ahorros y decisiones conscientes (Nivel intermedio)",
      en: "Financial clarity without guilt: needs, savings, and mindful spending (Intermediate)",
    },
    readTime: { es: "7 min de lectura", en: "7 min read" },
    paragraphs: [
      {
        heading: "1. Why Most Budgets Fail",
        en: "For many people, the word 'budget' sounds like a strict punishment—a spreadsheet designed to cancel every coffee, movie, or dinner with friends. Because overly restrictive plans feel miserable, most people abandon them after three weeks. A calm budget takes the opposite approach: it is simply a clear map showing where you want your money to go before the month begins.",
        es: "Para muchas personas, la palabra «presupuesto» suena a un castigo estricto: una hoja de cálculo diseñada para cancelar cada café, película o cena con amigos. Como los planes demasiado restrictivos se sienten miserables, la mayoría los abandona tras tres semanas. Un presupuesto tranquilo hace lo contrario: es simplemente un mapa claro que muestra adónde quieres que vaya tu dinero antes de empezar el mes.",
      },
      {
        heading: "2. Three Simple Buckets",
        en: "Instead of tracking forty complicated categories, a practical framework divides monthly income into three broad buckets: essentials, goals, and guilt-free enjoyment. Essentials cover rent, groceries, utilities, and transportation. Goals include building an emergency fund, paying off debt, or saving for travel. Enjoyment covers hobbies, dining out, and small treats you truly appreciate.",
        es: "En lugar de rastrear cuarenta categorías complicadas, un método práctico divide el ingreso mensual en tres grandes bloques: esenciales, metas y disfrute sin culpa. Los esenciales cubren alquiler, supermercado, servicios y transporte. Las metas incluyen crear un fondo de emergencia, pagar deudas o ahorrar para viajar. El disfrute cubre pasatiempos, salir a comer y pequeños gustos que de verdad valoras.",
      },
      {
        heading: "3. Spotting Silent Subscriptions",
        en: "One of the fastest ways to free up cash without feeling deprived is auditing recurring subscriptions. Streaming platforms, cloud storage upgrades, gym memberships, and forgotten mobile apps quietly renew every thirty days. Reviewing your bank statement once a quarter often reveals two or three services you barely use anymore.",
        es: "Una de las formas más rápidas de liberar dinero sin sentir privación es auditar las suscripciones recurrentes. Plataformas de streaming, almacenamiento en la nube, membresías de gimnasio y aplicaciones olvidadas se renuevan silenciosamente cada treinta días. Revisar tu estado de cuenta una vez por trimestre suele revelar dos o tres servicios que apenas usas.",
      },
      {
        heading: "4. The Peace of an Emergency Buffer",
        en: "Unexpected expenses—a flat tire, a dental visit, or a broken phone screen—are not rare emergencies; they are normal parts of adult life. Setting aside even a small automatic transfer every payday gradually builds an emergency buffer. Knowing you can handle a surprise bill without panicking transforms financial stress into calm confidence.",
        es: "Los gastos inesperados —una llanta pinchada, una visita al dentista o una pantalla rota— no son emergencias raras; son parte normal de la vida adulta. Apartar incluso una pequeña transferencia automática en cada día de pago construye poco a poco un colchón de emergencia. Saber que puedes cubrir una factura sorpresa sin entrar en pánico transforma el estrés financiero en confianza tranquila.",
      },
      {
        heading: "5. A Ten-Minute Monthly Check-In",
        en: "A good budget evolves with your life. At the end of each month, pour a cup of tea and spend ten minutes comparing your plan against reality. Do not judge yourself harshly if groceries cost more than expected—simply adjust next month's numbers. Over time, those brief monthly check-ins build lasting habits and genuine peace of mind.",
        es: "Un buen presupuesto evoluciona con tu vida. Al final de cada mes, sírvete una taza de té y dedica diez minutos a comparar tu plan con la realidad. No te juzgues con dureza si el supermercado costó más de lo previsto: simplemente ajusta las cifras del mes siguiente. Con el tiempo, esas breves revisiones mensuales construyen hábitos duraderos y auténtica tranquilidad.",
      },
    ],
    vocab: [
      { word: "spreadsheet", meaning: { es: "hoja de cálculo", en: "digital table for numbers and budgets" } },
      { word: "essentials", meaning: { es: "gastos esenciales / básicos", en: "necessary items like housing and food" } },
      { word: "utilities", meaning: { es: "servicios básicos (agua, luz)", en: "water, electricity, gas, internet" } },
      { word: "guilt-free", meaning: { es: "sin culpa", en: "enjoyed without feeling bad" } },
      { word: "audit", meaning: { es: "revisar / auditar en detalle", en: "inspect carefully" } },
      { word: "bank statement", meaning: { es: "estado de cuenta bancario", en: "monthly summary of transactions" } },
      { word: "payday", meaning: { es: "día de pago", en: "day when you receive your salary" } },
      { word: "peace of mind", meaning: { es: "tranquilidad mental", en: "calmness free from worry" } },
    ],
    questions: [
      {
        prompt: {
          es: "Why do overly restrictive budgets usually fail within a few weeks?",
          en: "Why do overly restrictive budgets usually fail within a few weeks?",
        },
        options: [
          "Because they feel like a miserable punishment",
          "Because banks do not allow budgeting",
          "Because people earn too much money",
        ],
        correct: 0,
        feedback: {
          es: "¡Correcto! Los planes demasiado restrictivos se sienten como un castigo y la gente los abandona.",
          en: "Correct! Overly restrictive plans feel miserable, so people abandon them.",
        },
      },
      {
        prompt: {
          es: "What are the three broad buckets in a calm monthly budget?",
          en: "What are the three broad buckets in a calm monthly budget?",
        },
        options: [
          "Essentials, goals, and guilt-free enjoyment",
          "Taxes, luxury cars, and stock tips",
          "Coffee, clothes, and vacations only",
        ],
        correct: 0,
        feedback: {
          es: "¡Bien! Los tres bloques son esenciales, metas y disfrute sin culpa.",
          en: "Well done! The three buckets are essentials, goals, and guilt-free enjoyment.",
        },
      },
      {
        prompt: {
          es: "What is one of the fastest ways to free up cash without feeling deprived?",
          en: "What is one of the fastest ways to free up cash without feeling deprived?",
        },
        options: [
          "Stopping grocery shopping completely",
          "Auditing and canceling unused recurring subscriptions",
          "Ignoring bank statements",
        ],
        correct: 1,
        feedback: {
          es: "¡Exacto! Revisar y cancelar suscripciones que apenas usas libera dinero rápidamente.",
          en: "Exactly! Auditing recurring subscriptions often uncovers services you barely use.",
        },
      },
      {
        prompt: {
          es: "How does the reading describe unexpected expenses like a flat tire or dental visit?",
          en: "How does the reading describe unexpected expenses like a flat tire or dental visit?",
        },
        options: [
          "Normal parts of adult life that an emergency buffer can handle",
          "Impossible events that never happen",
          "Reasons to stop saving money",
        ],
        correct: 0,
        feedback: {
          es: "¡Correcto! Son parte normal de la vida adulta y un fondo de emergencia te prepara para ellos.",
          en: "Correct! They are normal parts of adult life, handled smoothly with an emergency buffer.",
        },
      },
      {
        prompt: {
          es: "How can you build an emergency buffer steadily?",
          en: "How can you build an emergency buffer steadily?",
        },
        options: [
          "By setting up a small automatic transfer every payday",
          "By waiting to win the lottery",
          "By never checking your expenses",
        ],
        correct: 0,
        feedback: {
          es: "¡Muy bien! Una pequeña transferencia automática cada día de pago lo construye de forma constante.",
          en: "Well done! A small automatic transfer every payday builds it gradually.",
        },
      },
      {
        prompt: {
          es: "What should you do if groceries cost more than expected during a monthly check-in?",
          en: "What should you do if groceries cost more than expected during a monthly check-in?",
        },
        options: [
          "Give up on budgeting forever",
          "Adjust next month's numbers calmly without harsh judgment",
          "Stop eating vegetables",
        ],
        correct: 1,
        feedback: {
          es: "¡Perfecto! Ajusta las cifras del mes siguiente con calma y sin juzgarte con dureza.",
          en: "Perfect! Simply adjust next month's numbers without judging yourself harshly.",
        },
      },
    ],
  },
];
