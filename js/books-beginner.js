/**
 * LinguaVela — Beginner Readings Module (js/books-beginner.js)
 * 5 accessible, illustrated Beginner (A0–A1) stories with optional Spanish translation,
 * tap-to-listen vocabulary chips, and 5 comprehension questions each.
 */

window.LINGUAVELA_BEGINNER_BOOKS = [
  {
    id: "sunny-beach-day",
    level: "beginner",
    image: "../resources/BooksIcons/cover_beach_day.svg",
    imageAlt: {
      es: "Un día soleado en la playa con sombrilla roja, castillo de arena y olas azules.",
      en: "A sunny day at the beach with a red umbrella, a sandcastle, and blue waves.",
    },
    title: {
      es: "Leo's First Day at the Beach",
      en: "Leo's First Day at the Beach",
    },
    subtitle: {
      es: "Un castillo de arena, conchas brillantes y olas tibias bajo el sol",
      en: "A tall sandcastle, shiny seashells, and warm waves under the sun",
    },
    readTime: { es: "4 min de lectura", en: "4 min read" },
    paragraphs: [
      {
        en: "Saturday is warm and sunny. Seven-year-old Leo wakes up early because his family is going to the beach for the very first time. He packs his blue swimsuit, a yellow towel, a pair of sunglasses, and a red plastic bucket.",
        es: "El sábado está cálido y soleado. Leo, de siete años, se despierta temprano porque su familia va a la playa por primera vez. Empaca su traje de baño azul, una toalla amarilla, unas gafas de sol y un balde rojo de plástico.",
      },
      {
        en: "When they arrive, Leo takes off his sandals and steps onto the soft golden sand. The ocean is huge and bright turquoise. Gentle white waves roll onto the shore and tickle his toes. Leo laughs loudly because the water feels cool and refreshing.",
        es: "Cuando llegan, Leo se quita las sandalias y pisa la arena suave y dorada. El océano es enorme y de un azul turquesa brillante. Olas blancas y suaves llegan a la orilla y le hacen cosquillas en los dedos de los pies. Leo ríe fuerte porque el agua se siente fresca.",
      },
      {
        en: "Under a big red-and-white umbrella, Leo and his sister Sofia build a giant sandcastle. They dig a moat around the walls and place a tiny blue flag on the highest tower. Along the wet sand, Leo finds three pink seashells and a smooth white stone.",
        es: "Debajo de una gran sombrilla roja y blanca, Leo y su hermana Sofía construyen un castillo de arena gigante. Cavan un foso alrededor de las paredes y colocan una pequeña bandera azul en la torre más alta. En la arena mojada, Leo encuentra tres conchas rosadas y una piedra blanca y lisa.",
      },
      {
        en: "At noon, their parents open a cooler full of fresh watermelon slices, cheese sandwiches, and cold lemonade. Before going home, Leo looks at the sparkling sea and smiles. He already knows he wants to come back next summer.",
        es: "Al mediodía, sus padres abren una nevera portátil llena de rebanadas de sandía fresca, sándwiches de queso y limonada fría. Antes de volver a casa, Leo mira el mar brillante y sonríe. Ya sabe que quiere regresar el próximo verano.",
      },
    ],
    vocab: [
      { word: "swimsuit", meaning: { es: "traje de baño", en: "swimsuit" } },
      { word: "shore", meaning: { es: "orilla del mar", en: "edge of the sea" } },
      { word: "sandcastle", meaning: { es: "castillo de arena", en: "castle made of sand" } },
      { word: "seashells", meaning: { es: "conchas marinas", en: "shells from the sea" } },
      { word: "cooler", meaning: { es: "nevera portátil", en: "insulated box for cold food" } },
      { word: "sparkling", meaning: { es: "brillante / reluciente", en: "shining brightly" } },
    ],
    questions: [
      {
        prompt: {
          es: "Why does Leo wake up early on Saturday?",
          en: "Why does Leo wake up early on Saturday?",
        },
        options: [
          "He has a soccer game at school",
          "His family is going to the beach for the first time",
          "He wants to visit the zoo",
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! Leo se despierta temprano porque va a la playa por primera vez.",
          en: "Correct! Leo wakes up early because his family is going to the beach for the first time.",
        },
      },
      {
        prompt: {
          es: "What color is Leo's plastic bucket?",
          en: "What color is Leo's plastic bucket?",
        },
        options: ["Red", "Yellow", "Green"],
        correct: 0,
        feedback: {
          es: "¡Bien! Leo empaca un balde rojo de plástico («red plastic bucket»).",
          en: "Well done! Leo packs a red plastic bucket.",
        },
      },
      {
        prompt: {
          es: "Who helps Leo build the giant sandcastle?",
          en: "Who helps Leo build the giant sandcastle?",
        },
        options: ["His grandfather", "His sister Sofia", "His neighbor"],
        correct: 1,
        feedback: {
          es: "¡Exacto! Su hermana Sofía construye el castillo con él.",
          en: "Exactly! His sister Sofia helps him build the sandcastle.",
        },
      },
      {
        prompt: {
          es: "What does Leo find along the wet sand?",
          en: "What does Leo find along the wet sand?",
        },
        options: [
          "Three pink seashells and a smooth white stone",
          "A lost watch and a silver coin",
          "Two starfish and a green bottle",
        ],
        correct: 0,
        feedback: {
          es: "¡Perfecto! Encuentra tres conchas rosadas y una piedra blanca y lisa.",
          en: "Perfect! He finds three pink seashells and a smooth white stone.",
        },
      },
      {
        prompt: {
          es: "What fruit does the family eat for lunch?",
          en: "What fruit does the family eat for lunch?",
        },
        options: ["Apples", "Bananas", "Watermelon"],
        correct: 2,
        feedback: {
          es: "¡Correcto! Comen rebanadas de sandía fresca («watermelon slices»).",
          en: "Correct! They eat fresh watermelon slices.",
        },
      },
    ],
  },
  {
    id: "grandmas-garden",
    level: "beginner",
    image: "../resources/BooksIcons/cover_grandmas_garden.svg",
    imageAlt: {
      es: "Un jardín trasero soleado con girasoles altos, tomates rojos, una regadera azul y una mariposa.",
      en: "A sunny backyard garden with tall sunflowers, red tomatoes, a blue watering can, and a butterfly.",
    },
    title: {
      es: "Grandma Rosa's Backyard Garden",
      en: "Grandma Rosa's Backyard Garden",
    },
    subtitle: {
      es: "Girasoles altos, tomates maduros y paciencia bajo el sol de la mañana",
      en: "Tall sunflowers, ripe tomatoes, and patience in the morning sun",
    },
    readTime: { es: "4 min de lectura", en: "4 min read" },
    paragraphs: [
      {
        en: "Behind Grandma Rosa's little white house, there is a bright green garden surrounded by a wooden fence. Every Sunday morning, her grandson Mateo puts on his straw hat and walks outside to help her take care of the plants.",
        es: "Detrás de la pequeña casa blanca de la abuela Rosa, hay un jardín verde y luminoso rodeado por una cerca de madera. Cada domingo por la mañana, su nieto Mateo se pone su sombrero de paja y sale a ayudarla a cuidar las plantas.",
      },
      {
        en: "In the back row, five tall sunflowers turn their big yellow faces toward the sky. Beside them, small green vines hold dozens of sweet red cherry tomatoes. There are also rows of fresh mint, basil, and orange carrots hidden under the dark soil.",
        es: "En la fila de atrás, cinco girasoles altos giran sus grandes caras amarillas hacia el cielo. Junto a ellos, pequeñas ramas verdes sostienen docenas de dulces tomates cherry rojos. También hay filas de menta fresca, albahaca y zanahorias naranjas escondidas bajo la tierra oscura.",
      },
      {
        en: "Mateo fills a blue watering can and pours water gently around the roots of each plant. A pink butterfly lands on a sunflower petal and stays still for a moment. Grandma Rosa whispers that butterflies and bees are the garden's best helpers.",
        es: "Mateo llena una regadera azul y vierte agua suavemente alrededor de las raíces de cada planta. Una mariposa rosada se posa sobre un pétalo de girasol y se queda quieta un momento. La abuela Rosa susurra que las mariposas y las abejas son los mejores ayudantes del jardín.",
      },
      {
        en: "Before lunch, they fill a woven basket with ripe tomatoes and fragrant basil leaves. Inside the kitchen, they make warm tomato soup and toasted garlic bread. Mateo thinks food always tastes better when you help grow it yourself.",
        es: "Antes del almuerzo, llenan una cesta tejida con tomates maduros y hojas fragantes de albahaca. Dentro de la cocina, preparan sopa caliente de tomate y pan tostado con ajo. Mateo piensa que la comida siempre sabe mejor cuando ayudas a cultivarla tú mismo.",
      },
    ],
    vocab: [
      { word: "backyard", meaning: { es: "patio trasero", en: "yard behind a house" } },
      { word: "wooden fence", meaning: { es: "cerca de madera", en: "fence made of wood" } },
      { word: "watering can", meaning: { es: "regadera", en: "container for watering plants" } },
      { word: "soil", meaning: { es: "tierra / suelo", en: "earth where plants grow" } },
      { word: "ripe", meaning: { es: "maduro (listo para comer)", en: "ready to eat" } },
      { word: "fragrant", meaning: { es: "fragante / aromático", en: "having a pleasant smell" } },
    ],
    questions: [
      {
        prompt: {
          es: "When does Mateo help Grandma Rosa in the garden?",
          en: "When does Mateo help Grandma Rosa in the garden?",
        },
        options: ["Every Friday night", "Every Sunday morning", "Every Tuesday afternoon"],
        correct: 1,
        feedback: {
          es: "¡Correcto! Mateo ayuda a su abuela cada domingo por la mañana.",
          en: "Correct! Mateo helps his grandmother every Sunday morning.",
        },
      },
      {
        prompt: {
          es: "How many tall sunflowers grow in the back row?",
          en: "How many tall sunflowers grow in the back row?",
        },
        options: ["Three", "Five", "Ten"],
        correct: 1,
        feedback: {
          es: "¡Muy bien! Hay cinco girasoles altos («five tall sunflowers»).",
          en: "Well done! There are five tall sunflowers in the back row.",
        },
      },
      {
        prompt: {
          es: "What color is the watering can Mateo uses?",
          en: "What color is the watering can Mateo uses?",
        },
        options: ["Blue", "Yellow", "Red"],
        correct: 0,
        feedback: {
          es: "¡Exacto! Mateo usa una regadera azul («blue watering can»).",
          en: "Exactly! Mateo uses a blue watering can.",
        },
      },
      {
        prompt: {
          es: "Who does Grandma Rosa call the garden's best helpers?",
          en: "Who does Grandma Rosa call the garden's best helpers?",
        },
        options: ["Cats and dogs", "Butterflies and bees", "Birds and squirrels"],
        correct: 1,
        feedback: {
          es: "¡Correcto! Las mariposas y las abejas son los mejores ayudantes del jardín.",
          en: "Correct! She calls butterflies and bees the garden's best helpers.",
        },
      },
      {
        prompt: {
          es: "What do Mateo and Grandma Rosa cook for lunch?",
          en: "What do Mateo and Grandma Rosa cook for lunch?",
        },
        options: [
          "Tomato soup and toasted garlic bread",
          "Rice and grilled chicken",
          "Pancakes and fruit salad",
        ],
        correct: 0,
        feedback: {
          es: "¡Perfecto! Preparan sopa de tomate y pan tostado con ajo.",
          en: "Perfect! They make warm tomato soup and toasted garlic bread.",
        },
      },
    ],
  },
  {
    id: "rainy-day-bakery",
    level: "beginner",
    image: "../resources/BooksIcons/cover_rainy_bakery.svg",
    imageAlt: {
      es: "Ventana iluminada de una panadería en un día lluvioso con pan recién horneado, croissant y chocolate caliente.",
      en: "A warm bakery window on a rainy day with fresh bread, a croissant, and hot cocoa.",
    },
    title: {
      es: "Warm Bread on a Rainy Morning",
      en: "Warm Bread on a Rainy Morning",
    },
    subtitle: {
      es: "Gotas de lluvia en el cristal, aroma a pan tibio y una taza de chocolate",
      en: "Raindrops on the glass, the smell of warm bread, and a mug of hot cocoa",
    },
    readTime: { es: "4 min de lectura", en: "4 min read" },
    paragraphs: [
      {
        en: "On Wednesday morning, dark gray clouds cover the sky and steady rain taps on the windows. Daniel pulls on his yellow raincoat, opens his umbrella, and walks two blocks to the small bakery on Pine Street.",
        es: "El miércoles por la mañana, nubes gris oscuro cubren el cielo y una lluvia constante golpea las ventanas. Daniel se pone su impermeable amarillo, abre su paraguas y camina dos cuadras hasta la pequeña panadería de la calle Pine.",
      },
      {
        en: "When he pushes open the wooden door, a little brass bell rings. Inside, the air is warm and smells like butter, cinnamon, and freshly baked bread. Behind the glass counter, trays of golden croissants, round country loaves, and blueberry muffins sit in neat rows.",
        es: "Cuando empuja la puerta de madera, suena una pequeña campanilla de latón. Adentro, el aire es cálido y huele a mantequilla, canela y pan recién horneado. Detrás del mostrador de vidrio, bandejas de croissants dorados, hogazas rústicas y muffins de arándanos están acomodados en filas ordenadas.",
      },
      {
        en: "The baker, Mrs. Alvarez, greets Daniel with a warm smile. Daniel asks politely for one loaf of sourdough bread, two croissants, and a mug of hot cocoa. He sits at a small table near the window and watches people hurry past with colorful umbrellas.",
        es: "La panadera, la señora Álvarez, saluda a Daniel con una sonrisa amable. Daniel pide cortésmente una hogaza de pan de masa madre, dos croissants y una taza de chocolate caliente. Se sienta en una mesa pequeña junto a la ventana y observa a la gente pasar aprisa con paraguas de colores.",
      },
      {
        en: "The cocoa warms his hands while the rain makes soft music on the street outside. Ten minutes later, Daniel carries his paper bag home for breakfast with his family. Even a rainy morning feels bright when it starts at the bakery.",
        es: "El chocolate le calienta las manos mientras la lluvia hace música suave en la calle. Diez minutos después, Daniel lleva su bolsa de papel a casa para desayunar con su familia. Incluso una mañana lluviosa se siente luminosa cuando empieza en la panadería.",
      },
    ],
    vocab: [
      { word: "raincoat", meaning: { es: "impermeable", en: "coat that keeps rain out" } },
      { word: "two blocks", meaning: { es: "dos cuadras / manzanas", en: "two street sections" } },
      { word: "cinnamon", meaning: { es: "canela", en: "sweet brown spice" } },
      { word: "freshly baked", meaning: { es: "recién horneado", en: "just cooked in an oven" } },
      { word: "politely", meaning: { es: "cortésmente / con educación", en: "in a kind, respectful way" } },
      { word: "hot cocoa", meaning: { es: "chocolate caliente", en: "warm chocolate drink" } },
    ],
    questions: [
      {
        prompt: {
          es: "What is the weather like on Wednesday morning?",
          en: "What is the weather like on Wednesday morning?",
        },
        options: ["Hot and dry", "Cloudy and rainy", "Snowy and windy"],
        correct: 1,
        feedback: {
          es: "¡Correcto! Hay nubes grises y lluvia constante («steady rain»).",
          en: "Correct! Dark clouds cover the sky and steady rain is falling.",
        },
      },
      {
        prompt: {
          es: "Where is the small bakery located?",
          en: "Where is the small bakery located?",
        },
        options: ["On Oak Avenue", "On Pine Street", "Inside the train station"],
        correct: 1,
        feedback: {
          es: "¡Bien! La panadería está en la calle Pine («Pine Street»).",
          en: "Well done! The bakery is on Pine Street.",
        },
      },
      {
        prompt: {
          es: "What happens when Daniel opens the bakery door?",
          en: "What happens when Daniel opens the bakery door?",
        },
        options: ["A dog barks", "A little brass bell rings", "The lights turn off"],
        correct: 1,
        feedback: {
          es: "¡Exacto! Suena una pequeña campanilla de latón («brass bell»).",
          en: "Exactly! A little brass bell rings when he opens the door.",
        },
      },
      {
        prompt: {
          es: "What does Daniel drink at the table near the window?",
          en: "What does Daniel drink at the table near the window?",
        },
        options: ["Orange juice", "Green tea", "Hot cocoa"],
        correct: 2,
        feedback: {
          es: "¡Correcto! Toma una taza de chocolate caliente («hot cocoa»).",
          en: "Correct! He drinks a mug of hot cocoa.",
        },
      },
      {
        prompt: {
          es: "Who does Daniel bring the paper bag of bread home for?",
          en: "Who does Daniel bring the paper bag of bread home for?",
        },
        options: ["His family", "His teacher", "His soccer team"],
        correct: 0,
        feedback: {
          es: "¡Perfecto! Lleva el pan a casa para desayunar con su familia.",
          en: "Perfect! He carries the paper bag home for breakfast with his family.",
        },
      },
    ],
  },
  {
    id: "bus-ride-downtown",
    level: "beginner",
    image: "../resources/BooksIcons/cover_bus_library.svg",
    imageAlt: {
      es: "Un autobús urbano azul circulando frente a una biblioteca clásica con columnas.",
      en: "A blue city bus driving past a classic library building with columns.",
    },
    title: {
      es: "Maya's Bus Ride to the Library",
      en: "Maya's Bus Ride to the Library",
    },
    subtitle: {
      es: "Un boleto de autobús, una ruta hacia el centro y tres libros nuevos",
      en: "A bus ticket, a ride downtown, and three brand-new books to borrow",
    },
    readTime: { es: "4 min de lectura", en: "4 min read" },
    paragraphs: [
      {
        en: "Every other Saturday, Maya takes the number 14 city bus downtown to visit the public library. She waits at the green bus stop sign with her blue library card safely tucked inside her backpack.",
        es: "Cada dos sábados, Maya toma el autobús urbano número 14 hacia el centro para visitar la biblioteca pública. Espera en la señal verde de la parada con su tarjeta azul de la biblioteca bien guardada dentro de su mochila.",
      },
      {
        en: "When the bright blue bus arrives, the doors slide open with a soft hiss. Maya steps inside, taps her transit card on the yellow scanner, and says good morning to the driver. She chooses a seat by the window so she can watch the city go by.",
        es: "Cuando llega el autobús azul brillante, las puertas se abren deslizándose con un suave sonido. Maya sube, pasa su tarjeta de transporte por el escáner amarillo y le da los buenos días al conductor. Elige un asiento junto a la ventana para ver pasar la ciudad.",
      },
      {
        en: "Along the way, the bus passes a flower shop, a busy park, and a tall clock tower. After ten minutes, the electronic screen announces Central Library. Maya presses the red stop button and walks carefully to the front door.",
        es: "En el camino, el autobús pasa frente a una florería, un parque concurrido y una alta torre del reloj. Después de diez minutos, la pantalla electrónica anuncia Biblioteca Central. Maya presiona el botón rojo de parada y camina con cuidado hacia la puerta delantera.",
      },
      {
        en: "Inside the quiet library, Maya explores the shelves and picks three books: one about space, one about cooking, and a short mystery story. She checks them out at the front desk and rides the bus back home, excited to start reading.",
        es: "Dentro de la tranquila biblioteca, Maya explora los estantes y elige tres libros: uno sobre el espacio, uno sobre cocina y una historia corta de misterio. Los registra en el mostrador principal y toma el autobús de regreso a casa, emocionada por empezar a leer.",
      },
    ],
    vocab: [
      { word: "downtown", meaning: { es: "el centro de la ciudad", en: "central part of a city" } },
      { word: "bus stop", meaning: { es: "parada de autobús", en: "place where buses pick up riders" } },
      { word: "transit card", meaning: { es: "tarjeta de transporte", en: "card used to pay for buses/trains" } },
      { word: "driver", meaning: { es: "conductor / chofer", en: "person who drives a vehicle" } },
      { word: "stop button", meaning: { es: "botón de parada", en: "button pressed to request a stop" } },
      { word: "check out", meaning: { es: "sacar prestado (libros)", en: "borrow books officially" } },
    ],
    questions: [
      {
        prompt: {
          es: "Which bus number does Maya take downtown?",
          en: "Which bus number does Maya take downtown?",
        },
        options: ["Number 4", "Number 14", "Number 40"],
        correct: 1,
        feedback: {
          es: "¡Correcto! Maya toma el autobús número 14 («number 14»).",
          en: "Correct! Maya takes the number 14 city bus.",
        },
      },
      {
        prompt: {
          es: "How does Maya pay for her bus ride?",
          en: "How does Maya pay for her bus ride?",
        },
        options: [
          "She taps her transit card on the yellow scanner",
          "She gives the driver paper bills",
          "The bus is only for bicycles",
        ],
        correct: 0,
        feedback: {
          es: "¡Bien! Pasa su tarjeta de transporte por el escáner amarillo.",
          en: "Well done! She taps her transit card on the yellow scanner.",
        },
      },
      {
        prompt: {
          es: "How long does the bus ride to Central Library take?",
          en: "How long does the bus ride to Central Library take?",
        },
        options: ["Five minutes", "Ten minutes", "One hour"],
        correct: 1,
        feedback: {
          es: "¡Exacto! El viaje dura diez minutos («ten minutes»).",
          en: "Exactly! The bus ride takes ten minutes.",
        },
      },
      {
        prompt: {
          es: "What does Maya press when her stop is announced?",
          en: "What does Maya press when her stop is announced?",
        },
        options: ["The green door handle", "The red stop button", "The window switch"],
        correct: 1,
        feedback: {
          es: "¡Correcto! Presiona el botón rojo de parada («red stop button»).",
          en: "Correct! She presses the red stop button.",
        },
      },
      {
        prompt: {
          es: "Which three topics are Maya's new library books about?",
          en: "Which three topics are Maya's new library books about?",
        },
        options: [
          "Space, cooking, and mystery",
          "Dinosaurs, music, and sports",
          "History, painting, and cars",
        ],
        correct: 0,
        feedback: {
          es: "¡Perfecto! Elige un libro sobre el espacio, uno de cocina y una historia de misterio.",
          en: "Perfect! She picks books about space, cooking, and mystery.",
        },
      },
    ],
  },
  {
    id: "family-movie-night",
    level: "beginner",
    image: "../resources/BooksIcons/cover_movie_night.svg",
    imageAlt: {
      es: "Una sala acogedora de noche con pantalla iluminada, palomitas de maíz, pizza y estrellas por la ventana.",
      en: "A cozy living room at night with a glowing screen, popcorn, pizza, and stars outside the window.",
    },
    title: {
      es: "Friday Family Movie Night",
      en: "Friday Family Movie Night",
    },
    subtitle: {
      es: "Mantas suaves, pizza casera y risas en la sala de estar",
      en: "Soft blankets, homemade pizza, and laughter in the living room",
    },
    readTime: { es: "4 min de lectura", en: "4 min read" },
    paragraphs: [
      {
        en: "Friday evening is everyone's favorite time in the Morales house. After a busy week of work and school, the whole family turns off their phones and gathers in the living room for Movie Night.",
        es: "La tarde del viernes es el momento favorito de todos en la casa de la familia Morales. Después de una semana ocupada de trabajo y escuela, toda la familia apaga sus teléfonos y se reúne en la sala para la Noche de Películas.",
      },
      {
        en: "First, Dad and little brother Lucas make homemade cheese and pepperoni pizza in the kitchen. Meanwhile, Mom pops a huge bowl of salty popcorn and arranges soft blankets and fluffy pillows on the big brown sofa.",
        es: "Primero, papá y el hermano pequeño Lucas preparan pizza casera de queso y pepperoni en la cocina. Mientras tanto, mamá prepara un enorme tazón de palomitas saladas y acomoda mantas suaves y almohadas esponjosas en el gran sofá marrón.",
      },
      {
        en: "Each week, a different person gets to choose the movie. Tonight it is Lucas's turn, and he picks an animated adventure about a brave penguin who travels across the ocean. When the lights go dim, everyone sits close together.",
        es: "Cada semana, una persona diferente elige la película. Esta noche es el turno de Lucas, y escoge una aventura animada sobre un pingüino valiente que viaja por el océano. Cuando bajan las luces, todos se sientan muy juntos.",
      },
      {
        en: "During the funny parts, the living room fills with laughter. When the credits roll at nine thirty, they talk about their favorite scenes while cleaning up the bowls. Simple traditions like Friday Movie Night create the happiest memories.",
        es: "Durante las partes graciosas, la sala se llena de risas. Cuando salen los créditos a las nueve y media, hablan sobre sus escenas favoritas mientras recogen los tazones. Tradiciones sencillas como la Noche de Películas del viernes crean los recuerdos más felices.",
      },
    ],
    vocab: [
      { word: "living room", meaning: { es: "sala de estar", en: "main family sitting room" } },
      { word: "homemade", meaning: { es: "casero / hecho en casa", en: "made at home" } },
      { word: "blankets", meaning: { es: "mantas / cobijas", en: "soft warm covers" } },
      { word: "go dim", meaning: { es: "bajar la intensidad (luz)", en: "become softer and darker" } },
      { word: "brave", meaning: { es: "valiente", en: "showing courage" } },
      { word: "traditions", meaning: { es: "tradiciones", en: "habits repeated over time" } },
    ],
    questions: [
      {
        prompt: {
          es: "On which evening does the Morales family have Movie Night?",
          en: "On which evening does the Morales family have Movie Night?",
        },
        options: ["Monday evening", "Wednesday evening", "Friday evening"],
        correct: 2,
        feedback: {
          es: "¡Correcto! La Noche de Películas es los viernes por la tarde/noche.",
          en: "Correct! They have Movie Night on Friday evening.",
        },
      },
      {
        prompt: {
          es: "What do Dad and Lucas prepare in the kitchen?",
          en: "What do Dad and Lucas prepare in the kitchen?",
        },
        options: [
          "Homemade cheese and pepperoni pizza",
          "Chocolate cake and ice cream",
          "Chicken soup and salad",
        ],
        correct: 0,
        feedback: {
          es: "¡Bien! Preparan pizza casera de queso y pepperoni.",
          en: "Well done! They make homemade cheese and pepperoni pizza.",
        },
      },
      {
        prompt: {
          es: "Whose turn is it to choose the movie tonight?",
          en: "Whose turn is it to choose the movie tonight?",
        },
        options: ["Mom's turn", "Dad's turn", "Lucas's turn"],
        correct: 2,
        feedback: {
          es: "¡Exacto! Esta noche le toca elegir a Lucas.",
          en: "Exactly! Tonight it is Lucas's turn to choose the movie.",
        },
      },
      {
        prompt: {
          es: "What is the animated movie about?",
          en: "What is the animated movie about?",
        },
        options: [
          "A robot in a desert",
          "A brave penguin traveling across the ocean",
          "A detective in a castle",
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! Trata sobre un pingüino valiente que viaja por el océano.",
          en: "Correct! It is about a brave penguin who travels across the ocean.",
        },
      },
      {
        prompt: {
          es: "What time do the movie credits roll?",
          en: "What time do the movie credits roll?",
        },
        options: ["At eight o'clock", "At nine thirty", "At eleven o'clock"],
        correct: 1,
        feedback: {
          es: "¡Perfecto! Los créditos aparecen a las nueve y media («nine thirty»).",
          en: "Perfect! The credits roll at nine thirty.",
        },
      },
    ],
  },
];
