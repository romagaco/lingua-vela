/**
 * LinguaVela — Mock Call, Roleplay & Interview Studio Data (js/roleplay-data.js)
 * Pure vanilla data module (no external dependencies).
 *
 * Includes:
 *  - 12 multi-turn branching scenarios across 4 real-world categories:
 *      1. everyday  (Day-to-Day Scenes)
 *      2. interview (Job Interviews with STAR stages)
 *      3. phone     (Mock Phone & Support Calls)
 *      4. travel    (Travel & Emergencies)
 *  - 6 Job Interview Solo Recorder & STAR Coach prompts
 */

(() => {
  "use strict";

  const CATEGORIES = [
    { id: "all", icon: "🌐", es: "Todos", en: "All" },
    { id: "everyday", icon: "☕", es: "Día a Día", en: "Day-to-Day" },
    { id: "interview", icon: "💼", es: "Entrevistas", en: "Job Interviews" },
    { id: "phone", icon: "📞", es: "Llamadas Mock", en: "Mock Calls" },
    { id: "travel", icon: "✈️", es: "Viajes y Ayuda", en: "Travel & Help" },
  ];

  const SCENARIOS = [
    /* ======================================================================
       CATEGORY 1: DAY-TO-DAY SCENES (everyday)
       ====================================================================== */
    {
      id: "cafe-custom-order",
      category: "everyday",
      mode: "scene",
      level: "a1",
      levelBadge: "A0–A1",
      duration: "2–3 min",
      avatar: "☕",
      persona: { name: "Maya", role: { es: "Barista en cafetería", en: "Coffee Shop Barista" } },
      title: { es: "Pedir un café personalizado", en: "Ordering a Custom Coffee" },
      setting: {
        es: "Estás en una cafetería concurrida en Seattle. Quieres un latte helado con leche de avena y sin azúcar.",
        en: "You are at a busy café in Seattle. You want an iced latte with oat milk and no sugar.",
      },
      goal: {
        es: "Pedir tu bebida con leche de avena, confirmar el tamaño y pagar educadamente.",
        en: "Order your drink with oat milk, confirm the size, and pay politely.",
      },
      keyPhrases: [
        { en: "Can I get a medium iced latte, please?", es: "¿Me puedes dar un latte helado mediano, por favor?" },
        { en: "Could you make that with oat milk?", es: "¿Podrías hacerlo con leche de avena?" },
        { en: "No sugar, thanks.", es: "Sin azúcar, gracias." },
        { en: "I'll pay by card.", es: "Pagaré con tarjeta." },
      ],
      checklist: [
        { es: "Saludar y pedir la bebida", en: "Greet and order the drink" },
        { es: "Especificar leche de avena y tamaño", en: "Specify oat milk and size" },
        { es: "Confirmar si quieres algo de comer", en: "Respond to the upsell naturally" },
        { es: "Elegir método de pago y despedirte", en: "Pay and close politely" },
      ],
      turns: [
        {
          checklistIdx: 0,
          speakerLine: "Hi there! Welcome to Harbor Coffee. What can I get started for you today?",
          speakerTranslation: "¡Hola! Bienvenido a Harbor Coffee. ¿Qué te puedo preparar hoy?",
          promptHint: {
            es: "Saluda y pide un latte helado (iced latte).",
            en: "Greet Maya and ask for an iced latte.",
          },
          choices: [
            {
              text: "Hi! Can I get an iced latte, please?",
              tone: { type: "best", es: "Natural y amable", en: "Natural & Polite" },
              keywords: ["hi", "hello", "iced", "latte", "coffee", "please", "can i"],
              reaction: "Of course! One iced latte coming right up.",
              upgrade: "“Can I get…” or “Could I have…” sounds much more natural in the US than “Give me…”.",
            },
            {
              text: "Hello, I would like an iced latte.",
              tone: { type: "ok", es: "Correcto / Formal", en: "Correct / Slightly Formal" },
              keywords: ["would like", "want", "latte", "iced"],
              reaction: "Sure thing! I can make that for you.",
              upgrade: "Great clarity! In casual cafés, “Can I get an iced latte, please?” feels even warmer.",
            },
            {
              text: "Give me one cold coffee.",
              tone: { type: "risky", es: "Muy directo", en: "Too Direct" },
              keywords: ["give", "cold", "one"],
              reaction: "Oh—sure, an iced latte? Let me ring that up.",
              upgrade: "Avoid “Give me…” in English; add “Can I get…” + “please” to sound friendly.",
            },
          ],
        },
        {
          checklistIdx: 1,
          speakerLine: "What size would you like, and is regular milk okay?",
          speakerTranslation: "¿Qué tamaño te gustaría y está bien con leche normal?",
          promptHint: {
            es: "Pide tamaño mediano, leche de avena (oat milk) y sin azúcar.",
            en: "Ask for a medium with oat milk and no sugar.",
          },
          choices: [
            {
              text: "Medium, please. Could you make it with oat milk and no sugar?",
              tone: { type: "best", es: "Claro y completo", en: "Clear & Complete" },
              keywords: ["medium", "oat", "milk", "no sugar", "without sugar"],
              reaction: "Got it—medium iced oat latte, unsweetened.",
              upgrade: "“Could you make it with…” is the golden phrase for any food customization.",
            },
            {
              text: "Medium with oat milk, please.",
              tone: { type: "ok", es: "Bien (faltó sin azúcar)", en: "Good (missed no sugar)" },
              keywords: ["medium", "oat", "please"],
              reaction: "No problem, oat milk it is! Our lattes come unsweetened by default.",
              upgrade: "Nicely done! Adding “and no sugar” ensures there are no surprises.",
            },
            {
              text: "No normal milk. Put oat.",
              tone: { type: "risky", es: "Poco natural", en: "Unnatural Phrasing" },
              keywords: ["no", "normal", "put", "oat"],
              reaction: "Gotcha, switching that to oat milk for you.",
              upgrade: "Instead of “put oat”, say “with oat milk” or “Could I substitute oat milk?”.",
            },
          ],
        },
        {
          checklistIdx: 2,
          speakerLine: "Would you like to add a warm croissant or muffin with that?",
          speakerTranslation: "¿Te gustaría agregar un croissant calientito o un muffin?",
          promptHint: {
            es: "Rechaza amablemente o acepta si quieres, usando una frase natural.",
            en: "Politely decline (or accept) the pastry offer.",
          },
          choices: [
            {
              text: "No, thank you—just the coffee today.",
              tone: { type: "best", es: "Muy natural", en: "Very Natural" },
              keywords: ["no", "thank", "thanks", "just", "coffee", "that's all"],
              reaction: "Sounds good! That'll be $5.75.",
              upgrade: "“Just the coffee today” or “That's all, thanks” is the classic native response.",
            },
            {
              text: "Actually, yes—I'll take a croissant too, please.",
              tone: { type: "best", es: "Amable y fluido", en: "Warm & Fluent" },
              keywords: ["yes", "croissant", "muffin", "take", "add"],
              reaction: "Great choice! I'll warm that up for you. Your total is $9.25.",
              upgrade: "“Actually, yes—I'll take…” sounds spontaneous and confident.",
            },
            {
              text: "No, I don't want food.",
              tone: { type: "risky", es: "Algo seco", en: "Slightly Blunt" },
              keywords: ["don't want", "food"],
              reaction: "Okay, no problem. Your total is $5.75.",
              upgrade: "Soften refusals with “I'm good, thanks” or “Just the drink, please”.",
            },
          ],
        },
        {
          checklistIdx: 3,
          speakerLine: "Will that be cash or card? And can I get a name for the cup?",
          speakerTranslation: "¿Será en efectivo o con tarjeta? ¿Y me das un nombre para el vaso?",
          promptHint: {
            es: "Di que pagas con tarjeta y da tu nombre (o un nombre de práctica).",
            en: "Say you'll pay by card and give a name for the cup.",
          },
          choices: [
            {
              text: "Card, please. It's for Alex—thanks so much!",
              tone: { type: "best", es: "Perfecto", en: "Spot On" },
              keywords: ["card", "cash", "name", "thanks", "thank you", "for"],
              reaction: "Awesome, Alex! Tap right here, and we'll call your name at the end of the bar.",
              upgrade: "Short, friendly, and effortless—exactly how locals answer at a café.",
            },
            {
              text: "I will pay with my credit card. My name is Alex.",
              tone: { type: "ok", es: "Correcto", en: "Clear & Correct" },
              keywords: ["pay", "credit", "card", "my name"],
              reaction: "Perfect! You can tap your card whenever you're ready.",
              upgrade: "You can shorten this naturally to “By card, please. It's for Alex.”",
            },
            {
              text: "Card. Alex.",
              tone: { type: "risky", es: "Muy cortante", en: "Too Abrupt" },
              keywords: ["card", "alex"],
              reaction: "Sure, go ahead and tap. We'll have that right out.",
              upgrade: "Adding “please” and “thanks” makes brief exchanges feel warm.",
            },
          ],
        },
      ],
    },

    {
      id: "store-return-refund",
      category: "everyday",
      mode: "scene",
      level: "b1",
      levelBadge: "A2–B1",
      duration: "3–4 min",
      avatar: "🛍️",
      persona: { name: "Daniel", role: { es: "Encargado de devoluciones", en: "Store Returns Associate" } },
      title: { es: "Devolver un producto defectuoso", en: "Returning a Faulty Item" },
      setting: {
        es: "Compraste unos audífonos inalámbricos hace 5 días, pero el lado izquierdo dejó de funcionar. Tienes el recibo digital.",
        en: "You bought wireless earbuds 5 days ago, but the left earbud stopped charging. You have the digital receipt.",
      },
      goal: {
        es: "Explicar el problema con calma, mostrar el recibo y pedir un reembolso o cambio.",
        en: "Explain the defect clearly, provide the receipt, and request a refund or exchange.",
      },
      keyPhrases: [
        { en: "I'd like to return these earbuds.", es: "Me gustaría devolver estos audífonos." },
        { en: "The left one stopped charging.", es: "El izquierdo dejó de cargar." },
        { en: "I have the receipt on my phone.", es: "Tengo el recibo en mi teléfono." },
        { en: "Would it be possible to get a refund?", es: "¿Sería posible recibir un reembolso?" },
      ],
      checklist: [
        { es: "Indicar que deseas hacer una devolución", en: "State that you want to return an item" },
        { es: "Describir la falla específica", en: "Describe the specific defect" },
        { es: "Presentar el recibo y elegir reembolso/cambio", en: "Provide receipt & choose refund/exchange" },
        { es: "Confirmar el comprobante y cerrar bien", en: "Confirm return slip & thank the clerk" },
      ],
      turns: [
        {
          checklistIdx: 0,
          speakerLine: "Hi! Welcome to customer service. How can I help you today?",
          speakerTranslation: "¡Hola! Bienvenido a servicio al cliente. ¿Cómo te puedo ayudar hoy?",
          promptHint: {
            es: "Di que quieres devolver unos audífonos que compraste la semana pasada.",
            en: "Say you'd like to return earbuds you bought a few days ago.",
          },
          choices: [
            {
              text: "Hi, I'd like to return these earbuds I bought five days ago.",
              tone: { type: "best", es: "Claro y cortés", en: "Clear & Polite" },
              keywords: ["return", "earbuds", "headphones", "bought", "days ago"],
              reaction: "I'd be happy to help with that. May I ask what's wrong with them?",
              upgrade: "“I'd like to return…” sets a calm, cooperative tone right away.",
            },
            {
              text: "Hello, I have a problem with these earbuds.",
              tone: { type: "ok", es: "Buen inicio", en: "Good Opening" },
              keywords: ["problem", "issue", "earbuds", "broken"],
              reaction: "I'm sorry to hear that. What seems to be the issue?",
              upgrade: "Great start! Mentioning when you bought them speeds up the return.",
            },
            {
              text: "These don't work. I want my money back now.",
              tone: { type: "risky", es: "A la defensiva", en: "Too Confrontational" },
              keywords: ["money back", "now", "don't work"],
              reaction: "I understand you're frustrated. Let's take a look so I can help.",
              upgrade: "Even when annoyed, “I'd like to return these—they stopped working” gets faster help.",
            },
          ],
        },
        {
          checklistIdx: 1,
          speakerLine: "What seems to be the issue with them? Did they get damaged, or is it a charging problem?",
          speakerTranslation: "¿Cuál parece ser el problema? ¿Se dañaron o es un problema de carga?",
          promptHint: {
            es: "Explica que el audífono izquierdo dejó de cargar aunque el estuche tiene batería.",
            en: "Explain that the left earbud stopped charging even though the case is charged.",
          },
          choices: [
            {
              text: "The left earbud stopped charging completely, even when the case is full.",
              tone: { type: "best", es: "Preciso y natural", en: "Precise & Natural" },
              keywords: ["left", "stopped", "charging", "charge", "case", "battery"],
              reaction: "Ah, that sounds like a hardware defect. Definitely covered under our 30-day policy.",
              upgrade: "“Stopped + -ing” (stopped charging / stopped working) is super idiomatic.",
            },
            {
              text: "It's a charging problem—the left side doesn't turn on anymore.",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["charging", "left", "turn on", "work"],
              reaction: "Got it, thanks for letting me know. We can definitely take care of that.",
              upgrade: "Very clear! Adding “even when the case is full” rules out user error.",
            },
            {
              text: "Left no battery. Broken.",
              tone: { type: "risky", es: "Fragmentado", en: "Fragmented" },
              keywords: ["broken", "battery", "left"],
              reaction: "Okay, so the left earbud won't hold a charge. Let me check your receipt.",
              upgrade: "Use full verbs: “The left one won't charge” or “stopped working”.",
            },
          ],
        },
        {
          checklistIdx: 2,
          speakerLine: "Do you have the receipt with you? And would you prefer a replacement pair or a full refund?",
          speakerTranslation: "¿Traes el recibo contigo? ¿Y preferirías un reemplazo o un reembolso completo?",
          promptHint: {
            es: "Muestra tu recibo en el celular y di si prefieres reembolso o reemplazo.",
            en: "Show your digital receipt and state whether you want a refund or replacement.",
          },
          choices: [
            {
              text: "Yes, I have the digital receipt right here on my phone. I'd prefer a full refund, please.",
              tone: { type: "best", es: "Profesional", en: "Polite & Clear" },
              keywords: ["receipt", "phone", "digital", "refund", "replacement", "prefer"],
              reaction: "Perfect, let me scan that barcode. I'll put the refund back onto your original card.",
              upgrade: "“I'd prefer a full refund, please” is firm yet completely polite.",
            },
            {
              text: "Here's the receipt on my phone. Could I just exchange them for a new pair?",
              tone: { type: "best", es: "Muy natural", en: "Very Natural" },
              keywords: ["receipt", "exchange", "new pair", "replacement"],
              reaction: "Of course! Let me grab a fresh box from the back for you.",
              upgrade: "“Exchange them for a new pair” is exact retail English.",
            },
            {
              text: "Yes, phone receipt. Refund.",
              tone: { type: "risky", es: "Muy breve", en: "Too Brief" },
              keywords: ["phone", "refund"],
              reaction: "Sure thing, let me scan that and process your refund.",
              upgrade: "Try a complete sentence: “I have it on my phone. I'd like a refund, please.”",
            },
          ],
        },
        {
          checklistIdx: 3,
          speakerLine: "All set! You'll see the refund in 3 to 5 business days. Would you like a printed or email receipt?",
          speakerTranslation: "¡Listo! Verás el reembolso en 3 a 5 días hábiles. ¿Quieres el comprobante impreso o por correo?",
          promptHint: {
            es: "Elige comprobante por correo o impreso y agradece la ayuda.",
            en: "Choose email or printed receipt and thank Daniel.",
          },
          choices: [
            {
              text: "Email is great, thanks so much for your help!",
              tone: { type: "best", es: "Cierre ideal", en: "Ideal Closing" },
              keywords: ["email", "printed", "thanks", "thank you", "help"],
              reaction: "My pleasure! Have a great rest of your day.",
              upgrade: "“Email is great” / “Printed, please” + “thanks for your help” ends on a high note.",
            },
            {
              text: "Printed, please. Thank you!",
              tone: { type: "ok", es: "Amable", en: "Polite" },
              keywords: ["printed", "paper", "please", "thank"],
              reaction: "Here you go! Have a wonderful day.",
              upgrade: "Clean, polite, and natural.",
            },
            {
              text: "Send to my email. Bye.",
              tone: { type: "risky", es: "Algo brusco", en: "A Bit Abrupt" },
              keywords: ["send", "email", "bye"],
              reaction: "Sent! Take care.",
              upgrade: "Swap “Send to my email” for “By email, please. Thanks!”",
            },
          ],
        },
      ],
    },

    {
      id: "weekend-plans-friend",
      category: "everyday",
      mode: "scene",
      level: "b2",
      levelBadge: "B1–B2",
      duration: "3 min",
      avatar: "🎉",
      persona: { name: "Sam", role: { es: "Amigo cercano", en: "Close Friend" } },
      title: { es: "Organizar planes de fin de semana", en: "Making Weekend Plans" },
      setting: {
        es: "Tu amigo Sam quiere salir este sábado, pero tú tienes un compromiso en la mañana y prefieres algo relajado y económico por la tarde.",
        en: "Your friend Sam wants to hang out Saturday, but you're busy in the morning and want something low-key and budget-friendly in the afternoon.",
      },
      goal: {
        es: "Proponer la tarde, sugerir una actividad accesible y acordar hora y lugar.",
        en: "Steer the plan to the afternoon, suggest an affordable activity, and lock in time & place.",
      },
      keyPhrases: [
        { en: "I'm tied up in the morning, how about the afternoon?", es: "Estoy ocupado en la mañana, ¿qué tal por la tarde?" },
        { en: "I'm trying to keep it low-key / budget-friendly.", es: "Estoy tratando de hacer algo tranquilo / económico." },
        { en: "Works for me! Let's meet around 3.", es: "¡Me queda perfecto! Nos vemos como a las 3." },
      ],
      checklist: [
        { es: "Explicar que la mañana no puedes", en: "Explain morning conflict naturally" },
        { es: "Sugerir un plan relajado/económico", en: "Suggest a low-key/affordable plan" },
        { es: "Confirmar hora y punto de encuentro", en: "Lock in time & meeting spot" },
        { es: "Despedirte con entusiasmo", en: "Close warmly" },
      ],
      turns: [
        {
          checklistIdx: 0,
          speakerLine: "Hey! Are you free this Saturday? I was thinking we could grab brunch around 10.",
          speakerTranslation: "¡Hey! ¿Estás libre este sábado? Pensaba que podríamos ir a brunch como a las 10.",
          promptHint: {
            es: "Di que estás ocupado en la mañana, pero libre en la tarde.",
            en: "Say you're busy in the morning, but free in the afternoon.",
          },
          choices: [
            {
              text: "I'd love to hang out, but I'm tied up in the morning. Could we do the afternoon instead?",
              tone: { type: "best", es: "Súper natural", en: "Super Natural" },
              keywords: ["tied up", "busy", "morning", "afternoon", "instead", "love to"],
              reaction: "Totally! Afternoon actually works better for me too—I can sleep in.",
              upgrade: "“I'm tied up in the morning” is a great B2 idiom for being busy.",
            },
            {
              text: "Sorry, I'm busy at 10. Are you free after 2 PM?",
              tone: { type: "ok", es: "Claro y directo", en: "Clear & Direct" },
              keywords: ["sorry", "busy", "free", "after", "afternoon"],
              reaction: "Yeah, after 2 works great!",
              upgrade: "Great clarity! Adding “I'd love to…” keeps the friendly warmth.",
            },
            {
              text: "No, I can't in the morning.",
              tone: { type: "risky", es: "Sin alternativa", en: "No Alternative Offered" },
              keywords: ["no", "can't", "morning"],
              reaction: "Oh, bummer—maybe another time then? Or are you free later?",
              upgrade: "Always pair a “no” with a counter-proposal like “How about later in the day?”.",
            },
          ],
        },
        {
          checklistIdx: 1,
          speakerLine: "What are you in the mood for? That new rooftop steakhouse just opened downtown.",
          speakerTranslation: "¿De qué tienes ganas? Acaba de abrir ese nuevo restaurante caro en la terraza del centro.",
          promptHint: {
            es: "Sugiere algo más relajado y económico (caminata, tacos, café o parque).",
            en: "Steer gently toward something low-key and budget-friendly.",
          },
          choices: [
            {
              text: "That sounds cool, though I'm trying to save a bit this month. How about grabbing tacos and walking by the waterfront?",
              tone: { type: "best", es: "Honesto y con tacto", en: "Tactful & Natural" },
              keywords: ["save", "budget", "low-key", "tacos", "coffee", "walk", "park", "how about"],
              reaction: "Honestly, I'm trying to watch my spending too! Tacos by the water sounds way better.",
              upgrade: "Validating their idea (“That sounds cool, though…”) before pivoting is top-tier social English.",
            },
            {
              text: "Can we do something cheaper? Maybe coffee or a walk in the park?",
              tone: { type: "ok", es: "Directo", en: "Direct & Honest" },
              keywords: ["cheaper", "affordable", "coffee", "park", "walk"],
              reaction: "For sure! Let's grab street tacos or coffee in the park.",
              upgrade: "With close friends this is fine; “something more budget-friendly” sounds even smoother.",
            },
            {
              text: "Too expensive for me. No.",
              tone: { type: "risky", es: "Muy seco", en: "A Bit Blunt" },
              keywords: ["expensive", "no"],
              reaction: "Haha fair enough, what did you have in mind?",
              upgrade: "Try “That's a bit pricey for me right now—how about…?”.",
            },
          ],
        },
        {
          checklistIdx: 2,
          speakerLine: "Love it. Should we meet at the park entrance around 3:00, or do you want me to pick you up?",
          speakerTranslation: "Me encanta. ¿Nos vemos en la entrada del parque como a las 3:00 o paso por ti?",
          promptHint: {
            es: "Confirma la hora y el punto de encuentro.",
            en: "Confirm 3:00 PM and how you'll meet.",
          },
          choices: [
            {
              text: "3:00 at the main park entrance works for me! I'll text you when I'm on my way.",
              tone: { type: "best", es: "Nativo total", en: "Native Fluency" },
              keywords: ["3", "entrance", "works for me", "text", "on my way", "meet"],
              reaction: "Sweet! I'll bring a couple of sodas just in case.",
              upgrade: "“Works for me” + “I'll text you when I'm on my way” is 100% authentic everyday English.",
            },
            {
              text: "Yes, let's meet at 3:00 at the entrance.",
              tone: { type: "ok", es: "Correcto", en: "Clear" },
              keywords: ["yes", "meet", "3", "entrance"],
              reaction: "Awesome, see you there!",
              upgrade: "Clear and easy—great job confirming both time and place.",
            },
            {
              text: "Pick me up maybe.",
              tone: { type: "risky", es: "Inseguro", en: "Unclear" },
              keywords: ["pick", "maybe"],
              reaction: "Okay, just shoot me a text on Saturday morning so I know for sure!",
              upgrade: "Give a clear answer: “If you don't mind picking me up around 2:45, that'd be awesome!”",
            },
          ],
        },
        {
          checklistIdx: 3,
          speakerLine: "Awesome, looking forward to catching up! See you Saturday.",
          speakerTranslation: "Genial, ¡qué ganas de ponernos al día! Nos vemos el sábado.",
          promptHint: {
            es: "Cierra la conversación con calidez.",
            en: "Wrap up warmly.",
          },
          choices: [
            {
              text: "Same here! Can't wait—see you Saturday!",
              tone: { type: "best", es: "Cálido y natural", en: "Warm & Natural" },
              keywords: ["same", "can't wait", "see you", "saturday", "looking forward"],
              reaction: "See ya! Have a great rest of your week.",
              upgrade: "“Same here! Can't wait” mirrors Sam's energy naturally.",
            },
            {
              text: "Me too. Goodbye until Saturday.",
              tone: { type: "ok", es: "Un poco rígido", en: "Slightly Stiff" },
              keywords: ["me too", "goodbye", "saturday"],
              reaction: "Catch you Saturday!",
              upgrade: "Among friends, “See you Saturday!” or “Catch you then!” beats “Goodbye until…”.",
            },
            {
              text: "Ok bye.",
              tone: { type: "risky", es: "Frío", en: "Cold" },
              keywords: ["ok", "bye"],
              reaction: "Later!",
              upgrade: "Add a quick warm phrase like “Sounds good, see you then!”",
            },
          ],
        },
      ],
    },

    /* ======================================================================
       CATEGORY 2: JOB INTERVIEWS (interview)
       ====================================================================== */
    {
      id: "hr-phone-screen",
      category: "interview",
      mode: "interview",
      level: "b1",
      levelBadge: "A2–B1",
      duration: "4 min",
      avatar: "👩‍💼",
      persona: { name: "Rachel Kim", role: { es: "Reclutadora de RR. HH. (HR)", en: "HR Recruiter" } },
      title: { es: "Llamada filtro de Recursos Humanos", en: "HR Phone Screen: First Impression" },
      setting: {
        es: "Rachel te llama para una entrevista inicial de 10 minutos para un puesto bilingüe de Soporte / Operaciones.",
        en: "Rachel is calling you for a 10-minute screening call for a bilingual Support / Operations role.",
      },
      goal: {
        es: "Presentarte con estructura (Presente–Pasado–Futuro), mostrar motivación y hacer una buena pregunta al final.",
        en: "Deliver a crisp Present–Past–Future intro, express motivation, and ask a thoughtful closing question.",
      },
      keyPhrases: [
        { en: "Thanks so much for taking the time to speak with me.", es: "Muchas gracias por tomarse el tiempo de hablar conmigo." },
        { en: "Currently, I work in… / I've been focusing on…", es: "Actualmente trabajo en… / Me he enfocado en…" },
        { en: "What excited me about this role is…", es: "Lo que me entusiasmó de este puesto es…" },
        { en: "What does success look like in the first 90 days?", es: "¿Cómo se ve el éxito en los primeros 90 días?" },
      ],
      checklist: [
        { es: "Saludo profesional y tono seguro", en: "Professional greeting & confident tone" },
        { es: "Resumen Presente–Pasado–Futuro", en: "Present–Past–Future elevator pitch" },
        { es: "Conectar tu experiencia con la empresa", en: "Connect skills to the company" },
        { es: "Hacer una pregunta inteligente al cierre", en: "Ask a smart closing question" },
      ],
      turns: [
        {
          checklistIdx: 0,
          starStage: "Opening",
          speakerLine: "Hi! This is Rachel from BrightWave HR. Thanks for hopping on a call today—is now still a good time?",
          speakerTranslation: "¡Hola! Soy Rachel de RR. HH. de BrightWave. Gracias por atender la llamada hoy, ¿sigue siendo un buen momento?",
          promptHint: {
            es: "Confirma que es buen momento y agradece la llamada con energía positiva.",
            en: "Confirm it's a great time and thank Rachel warmly.",
          },
          choices: [
            {
              text: "Hi Rachel! Yes, now is a great time. Thank you so much for reaching out!",
              tone: { type: "best", es: "Profesional y cálido", en: "Warm & Professional" },
              keywords: ["hi", "rachel", "great time", "good time", "thank", "reaching out"],
              reaction: "Wonderful! I'm excited to learn more about your background.",
              upgrade: "Using the interviewer's name + “Thank you for reaching out” instantly builds rapport.",
            },
            {
              text: "Hello, yes I am ready for the interview.",
              tone: { type: "ok", es: "Correcto", en: "Polite & Ready" },
              keywords: ["hello", "yes", "ready", "interview"],
              reaction: "Great, let's dive right in!",
              upgrade: "Solid! Adding “Thanks for taking the time” sounds even more polished.",
            },
            {
              text: "Yeah, go ahead.",
              tone: { type: "risky", es: "Demasiado informal", en: "Too Casual" },
              keywords: ["yeah", "go ahead"],
              reaction: "Alright, let's get started then.",
              upgrade: "Avoid “Yeah, go ahead” on an interview call; open with “Yes, it's a great time—thanks for calling!”",
            },
          ],
        },
        {
          checklistIdx: 1,
          starStage: "Present–Past–Future",
          speakerLine: "To kick things off, could you tell me a little bit about yourself and your recent experience?",
          speakerTranslation: "Para empezar, ¿podrías contarme un poco sobre ti y tu experiencia reciente?",
          promptHint: {
            es: "Usa la fórmula Presente–Pasado–Futuro: qué haces, qué lograste y por qué buscas este puesto.",
            en: "Use Present–Past–Future: your current focus, past impact, and why this role.",
          },
          choices: [
            {
              text: "Of course! Currently I handle bilingual client support, where I improved response times by 20%. Before that I coordinated schedules for a small team, and now I'm excited to grow in a customer-focused company like BrightWave.",
              tone: { type: "best", es: "Estructura ganadora", en: "Winning Structure" },
              keywords: ["currently", "experience", "support", "team", "excited", "grow", "improved"],
              reaction: "That's a great track record—a 20% improvement in response time really stands out.",
              upgrade: "Present → Past → Future + one concrete metric is the gold standard for “Tell me about yourself”.",
            },
            {
              text: "I have two years of customer service experience and I speak English and Spanish. I like helping people solve problems.",
              tone: { type: "ok", es: "Claro pero breve", en: "Clear but Brief" },
              keywords: ["years", "experience", "english", "spanish", "helping", "problems"],
              reaction: "Awesome, bilingual problem-solvers are exactly what we need.",
              upgrade: "Good foundation! Next time, add one measurable achievement and why you want *this* company.",
            },
            {
              text: "Well, I was born here, I studied a few things, and I really just need a stable job right now.",
              tone: { type: "risky", es: "Sin foco laboral", en: "Off-Focus" },
              keywords: ["born", "need a job", "stable"],
              reaction: "I see—could you share a bit more about the skills you'd bring to this role?",
              upgrade: "Focus on professional value rather than personal bio or just needing a job.",
            },
          ],
        },
        {
          checklistIdx: 2,
          starStage: "Motivation",
          speakerLine: "What caught your eye about this role at BrightWave specifically?",
          speakerTranslation: "¿Qué te llamó la atención de este puesto en BrightWave específicamente?",
          promptHint: {
            es: "Conecta algo de la empresa (crecimiento, impacto, cultura) con tus fortalezas.",
            en: "Connect something specific about the role/company to your strengths.",
          },
          choices: [
            {
              text: "What excited me most is how BrightWave blends tech with human support. I love translating complex issues into clear solutions for customers.",
              tone: { type: "best", es: "Específico y auténtico", en: "Specific & Authentic" },
              keywords: ["excited", "brightwave", "support", "solutions", "customers", "role"],
              reaction: "You nailed our mission—that's exactly how our team operates.",
              upgrade: "Showing you researched the company separates top 10% candidates from the rest.",
            },
            {
              text: "I saw that it's a growing company with good benefits and remote flexibility.",
              tone: { type: "ok", es: "Honesto / Genérico", en: "Honest but Generic" },
              keywords: ["growing", "benefits", "remote", "flexibility"],
              reaction: "We do value flexibility! And we're growing fast this quarter.",
              upgrade: "Pair perks with what *you* can contribute to the team.",
            },
            {
              text: "Honestly, I applied to a lot of jobs and yours looked okay.",
              tone: { type: "risky", es: "Falta de interés", en: "Shows Low Interest" },
              keywords: ["lot of jobs", "looked okay"],
              reaction: "Got it. Well, let me tell you a bit more about what the team does.",
              upgrade: "Never admit mass-applying; always highlight at least one genuine aspect of the role.",
            },
          ],
        },
        {
          checklistIdx: 3,
          starStage: "Closing",
          speakerLine: "We have a couple of minutes left—what questions do you have for me about the role or next steps?",
          speakerTranslation: "Nos quedan un par de minutos, ¿qué preguntas tienes para mí sobre el puesto o los siguientes pasos?",
          promptHint: {
            es: "Haz una pregunta inteligente sobre el éxito en el puesto o el proceso de selección.",
            en: "Ask a thoughtful question about success in the role or next steps.",
          },
          choices: [
            {
              text: "Yes! What does success look like in the first 90 days, and what are the next steps in the interview process?",
              tone: { type: "best", es: "Pregunta de alto impacto", en: "High-Impact Question" },
              keywords: ["success", "90 days", "next steps", "process", "team", "role"],
              reaction: "Great question! In the first 90 days we focus on onboarding and ownership. Next step is a panel chat next week—I'll email you today!",
              upgrade: "Asking about “the first 90 days” shows ownership and forward thinking.",
            },
            {
              text: "When will I hear back about the next interview?",
              tone: { type: "ok", es: "Práctico", en: "Practical" },
              keywords: ["when", "hear back", "next", "interview"],
              reaction: "You'll hear from me by Friday with an update!",
              upgrade: "Good practical question—pairing it with a role-focused question leaves a stronger impression.",
            },
            {
              text: "No questions, I'm good.",
              tone: { type: "risky", es: "Oportunidad perdida", en: "Missed Opportunity" },
              keywords: ["no questions", "good"],
              reaction: "Okay, thanks for your time today. We'll be in touch.",
              upgrade: "Always prepare 1–2 questions; saying “no questions” can signal low curiosity.",
            },
          ],
        },
      ],
    },

    {
      id: "behavioral-star-interview",
      category: "interview",
      mode: "interview",
      level: "b2",
      levelBadge: "B2–C1",
      duration: "4–5 min",
      avatar: "🧑‍💻",
      persona: { name: "Marcus Vance", role: { es: "Hiring Manager", en: "Engineering / Ops Manager" } },
      title: { es: "Entrevista Conductual (Método STAR)", en: "Behavioral Interview (STAR Method)" },
      setting: {
        es: "Marcus evalúa cómo manejas presión y plazos ajustados usando el método STAR (Situation, Task, Action, Result).",
        en: "Marcus is evaluating how you handle pressure and tight deadlines using the STAR framework.",
      },
      goal: {
        es: "Responder paso a paso cubriendo Situation, Task, Action y Result con datos concretos.",
        en: "Walk smoothly through Situation, Task, Action, and Result with a measurable outcome.",
      },
      keyPhrases: [
        { en: "In my previous role, we faced a tight deadline when…", es: "En mi puesto anterior, enfrentamos un plazo ajustado cuando…" },
        { en: "My responsibility was to coordinate…", es: "Mi responsabilidad era coordinar…" },
        { en: "I broke the work into priorities and communicated early.", es: "Dividí el trabajo por prioridades y comuniqué con anticipación." },
        { en: "As a result, we launched on time with zero critical errors.", es: "Como resultado, lanzamos a tiempo sin errores críticos." },
      ],
      checklist: [
        { es: "S — Situation: Contexto breve y claro", en: "S — Situation: Crisp context" },
        { es: "T — Task: Tu responsabilidad exacta", en: "T — Task: Your specific ownership" },
        { es: "A — Action: Pasos concretos que tomaste", en: "A — Action: Concrete steps YOU took" },
        { es: "R — Result: Resultado medible + aprendizaje", en: "R — Result: Measurable outcome" },
      ],
      turns: [
        {
          checklistIdx: 0,
          starStage: "S — Situation",
          speakerLine: "Tell me about a time you had to deliver something under a really tight deadline. What was the situation?",
          speakerTranslation: "Cuéntame de alguna vez que tuviste que entregar algo bajo un plazo muy ajustado. ¿Cuál era la situación?",
          promptHint: {
            es: "S (Situation): Da el contexto en 1–2 frases claras (qué pasó y por qué era urgente).",
            en: "S (Situation): Set the scene concisely in 1–2 sentences.",
          },
          choices: [
            {
              text: "Last quarter, a key client moved our product onboarding deadline up by a full week right before launch.",
              tone: { type: "best", es: "Conciso y claro", en: "Crisp & Clear" },
              keywords: ["quarter", "client", "deadline", "week", "launch", "situation", "project"],
              reaction: "Oof, losing a whole week is tough. What was your specific role in that?",
              upgrade: "Great Situation: 1 sentence, clear stakes, no rambling.",
            },
            {
              text: "We had a very stressful project where everything was late and the client was angry.",
              tone: { type: "ok", es: "Algo vago", en: "A Bit Vague" },
              keywords: ["stressful", "project", "late", "client"],
              reaction: "I hear you. What exactly were you responsible for?",
              upgrade: "Focus on objective facts (“moved the deadline up by a week”) rather than just “stressful”.",
            },
            {
              text: "My coworker didn't do their job so everything fell apart.",
              tone: { type: "risky", es: "Culpar a otros", en: "Blaming Others" },
              keywords: ["coworker", "didn't", "fault", "blame"],
              reaction: "Got it—how did you step in to handle your part?",
              upgrade: "Never blame teammates in interviews; frame it around the challenge itself.",
            },
          ],
        },
        {
          checklistIdx: 1,
          starStage: "T — Task",
          speakerLine: "Got it. What was your exact responsibility or goal in that moment?",
          speakerTranslation: "Entiendo. ¿Cuál era tu responsabilidad o meta exacta en ese momento?",
          promptHint: {
            es: "T (Task): Define qué dependía de ti específicamente.",
            en: "T (Task): Clarify what YOU owned.",
          },
          choices: [
            {
              text: "My responsibility was to align three teams, audit the must-have deliverables, and get the client live without sacrificing quality.",
              tone: { type: "best", es: "Liderazgo claro", en: "Clear Ownership" },
              keywords: ["responsibility", "goal", "align", "deliverables", "quality", "task", "owned"],
              reaction: "That's a lot of moving parts. Walk me through the actions you took.",
              upgrade: "Starting with “My responsibility was to…” signals strong personal ownership.",
            },
            {
              text: "I had to finish the report and send it to the client on Friday.",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["finish", "report", "client", "deadline"],
              reaction: "Okay, and how did you pull it off in time?",
              upgrade: "Clear and grounded! Mentioning the constraint (“without sacrificing quality”) elevates it.",
            },
            {
              text: "We just tried to do everything as fast as possible.",
              tone: { type: "risky", es: "Falta de enfoque", en: "Unfocused" },
              keywords: ["we", "fast", "everything"],
              reaction: "Sure, though I'm curious what *you* specifically owned.",
              upgrade: "Interviewers hire *you*, not “we”—state your personal task clearly.",
            },
          ],
        },
        {
          checklistIdx: 2,
          starStage: "A — Action",
          speakerLine: "What concrete steps did you take to get back on track?",
          speakerTranslation: "¿Qué pasos concretos tomaste para volver al camino?",
          promptHint: {
            es: "A (Action): Describe 2–3 acciones tuyas usando verbos en primera persona (“I prioritized… I created…”).",
            en: "A (Action): Share 2–3 concrete actions using 'I' statements.",
          },
          choices: [
            {
              text: "First, I separated critical launch items from nice-to-haves. Then I set up a 10-minute daily standup to unblock bottlenecks and kept the client updated every afternoon.",
              tone: { type: "best", es: "Acción estratégica", en: "Strategic Action" },
              keywords: ["first", "prioritized", "separated", "daily", "updated", "communicated", "action"],
              reaction: "Smart—proactive communication plus ruthless prioritization is huge.",
              upgrade: "Sequencing words (“First… Then…”) make complex actions effortless to follow.",
            },
            {
              text: "I worked extra hours and checked every detail myself until it was done.",
              tone: { type: "ok", es: "Esfuerzo individual", en: "Hard Work, Less Process" },
              keywords: ["worked", "extra", "hours", "checked", "myself"],
              reaction: "I appreciate the dedication! Did you change anything about the process too?",
              upgrade: "Hard work is good, but managers love *smart systems* (prioritization, communication).",
            },
            {
              text: "I told everyone to hurry up and hoped for the best.",
              tone: { type: "risky", es: "Sin método", en: "No Real Plan" },
              keywords: ["hurry", "hoped"],
              reaction: "Hmm, did that end up working out?",
              upgrade: "Always highlight structured actions: triaging scope, unblocking teammates, communicating.",
            },
          ],
        },
        {
          checklistIdx: 3,
          starStage: "R — Result",
          speakerLine: "And what was the final outcome? What did you take away from it?",
          speakerTranslation: "¿Y cuál fue el resultado final? ¿Qué aprendizaje te llevaste?",
          promptHint: {
            es: "R (Result): Comparte el resultado medible y un aprendizaje breve.",
            en: "R (Result): Share the measurable outcome and a quick takeaway.",
          },
          choices: [
            {
              text: "As a result, we launched a day early with zero critical bugs, and the client renewed for another year. Since then, I've built a reusable launch checklist for the whole team.",
              tone: { type: "best", es: "Resultado + Sistema", en: "Metric + Lasting Impact" },
              keywords: ["result", "launched", "zero", "early", "renewed", "checklist", "learned"],
              reaction: "Turning a fire drill into a reusable team checklist—that's exactly the mindset we look for.",
              upgrade: "Ending with a measurable win + a lasting process improvement is an A+ STAR finish.",
            },
            {
              text: "We delivered it on time and the client was happy.",
              tone: { type: "ok", es: "Correcto pero corto", en: "Good, Could Be Richer" },
              keywords: ["delivered", "on time", "happy", "client"],
              reaction: "Nice work hitting the deadline!",
              upgrade: "Add one number or what you changed afterward to make your Result memorable.",
            },
            {
              text: "We finished, so I was just glad it was over.",
              tone: { type: "risky", es: "Sin reflexión", en: "No Reflection" },
              keywords: ["finished", "glad", "over"],
              reaction: "Fair enough—always a relief to cross the finish line.",
              upgrade: "Show growth by sharing *what you learned* or how you prevented it next time.",
            },
          ],
        },
      ],
    },

    {
      id: "salary-negotiation",
      category: "interview",
      mode: "interview",
      level: "c1",
      levelBadge: "C1–C2",
      duration: "4 min",
      avatar: "🤝",
      persona: { name: "Elena Brooks", role: { es: "Directora de Talento", en: "VP of People" } },
      title: { es: "Negociación de Salario y Modalidad", en: "Salary & Hybrid Work Negotiation" },
      setting: {
        es: "Recibiste una oferta oficial, pero el salario base está 10% debajo de tu objetivo. Quieres negociar con tacto y datos de mercado.",
        en: "You received a formal job offer, but the base salary is 10% below your target. Negotiate tactfully using market data.",
      },
      goal: {
        es: "Expresar entusiasmo por la oferta, anclar tu contraoferta con valor y acordar el siguiente paso.",
        en: "Express enthusiasm, anchor your counteroffer with value/data, and agree on next steps.",
      },
      keyPhrases: [
        { en: "I'm thrilled about the offer and excited to join the team.", es: "Estoy encantado con la oferta y emocionado por unirme al equipo." },
        { en: "Based on my experience and market benchmarks…", es: "Con base en mi experiencia y referencias del mercado…" },
        { en: "Is there flexibility to move closer to…?", es: "¿Hay flexibilidad para acercarnos a…?" },
        { en: "I'd also love to discuss the total package, including hybrid days.", es: "También me encantaría hablar del paquete total, incluyendo días híbridos." },
      ],
      checklist: [
        { es: "Mostrar entusiasmo genuino primero", en: "Lead with genuine enthusiasm" },
        { es: "Presentar contraoferta basada en valor", en: "Anchor counteroffer with data/value" },
        { es: "Explorar flexibilidad en el paquete total", en: "Explore total compensation / hybrid perks" },
        { es: "Cerrar con cordialidad y tiempo claro", en: "Close collaboratively with timeline" },
      ],
      turns: [
        {
          checklistIdx: 0,
          starStage: "Opening",
          speakerLine: "Congratulations! We'd love to offer you the Senior Specialist role at $72,000 base. How does that sound to you?",
          speakerTranslation: "¡Felicidades! Nos encantaría ofrecerte el puesto de Especialista Senior con $72,000 base. ¿Cómo te suena?",
          promptHint: {
            es: "Agradece con entusiasmo, pero NO aceptes de inmediato; abre espacio para hablar de compensación.",
            en: "Thank Elena enthusiastically and open the door to discussing compensation.",
          },
          choices: [
            {
              text: "Thank you so much, Elena—I'm genuinely thrilled about the offer and the team! I'd love to discuss the compensation package briefly if you have a moment.",
              tone: { type: "best", es: "Diplomático y seguro", en: "Diplomatic & Confident" },
              keywords: ["thank", "thrilled", "excited", "offer", "discuss", "compensation", "package"],
              reaction: "Of course! I'm glad you're excited. What did you have in mind?",
              upgrade: "Always anchor positivity *before* negotiating—it frames you as a partner, not an adversary.",
            },
            {
              text: "Thanks for the offer! That's a little lower than I expected, though.",
              tone: { type: "ok", es: "Directo", en: "Direct" },
              keywords: ["thanks", "lower", "expected", "offer"],
              reaction: "I appreciate your honesty. Tell me what range you were targeting.",
              upgrade: "Good honesty—softening with “I'd love to explore the compensation” feels even smoother.",
            },
            {
              text: "$72,000 is too low. I need $80,000.",
              tone: { type: "risky", es: "Muy rígido", en: "Too Ultimatum-Like" },
              keywords: ["too low", "need", "80"],
              reaction: "I see—that's a noticeable gap. Can you share what's driving that number?",
              upgrade: "Avoid ultimatums; use collaborative language like “Is there flexibility around…?”.",
            },
          ],
        },
        {
          checklistIdx: 1,
          starStage: "Counteroffer",
          speakerLine: "What target range were you hoping for, and how did you arrive at it?",
          speakerTranslation: "¿Qué rango esperabas y cómo llegaste a esa cifra?",
          promptHint: {
            es: "Menciona tu objetivo ($78k–$80k) respaldado por tu experiencia y el mercado.",
            en: "State your target ($78k–$80k) backed by your experience and market benchmarks.",
          },
          choices: [
            {
              text: "Based on my five years leading bilingual operations and current market benchmarks for this role, I was targeting closer to $78,000 to $80,000. Is there flexibility to move in that direction?",
              tone: { type: "best", es: "Ejecutivo C1", en: "Executive-Level Framing" },
              keywords: ["based on", "experience", "market", "benchmarks", "78", "80", "flexibility"],
              reaction: "That's well-reasoned. Our strict base ceiling is $76,500, though we do have room on other parts of the package.",
              upgrade: "“Based on [experience] and [market benchmarks]… Is there flexibility…?” is textbook executive negotiation.",
            },
            {
              text: "I was hoping for $79,000 because I have a lot of experience in this field.",
              tone: { type: "ok", es: "Razonable", en: "Reasonable" },
              keywords: ["hoping", "79", "78", "80", "experience"],
              reaction: "Understood. Let me share where we have room—base can go up to $76,500.",
              upgrade: "Adding “market benchmarks” makes your request feel objective rather than personal.",
            },
            {
              text: "My rent went up so I really need $80,000.",
              tone: { type: "risky", es: "Razón personal", en: "Personal Need vs. Value" },
              keywords: ["rent", "bills", "need"],
              reaction: "I understand cost of living is tough. Compensation has to tie to our role band, though.",
              upgrade: "Always anchor salary to *business value & market rates*, never personal expenses.",
            },
          ],
        },
        {
          checklistIdx: 2,
          starStage: "Total Package",
          speakerLine: "We could stretch the base to $76,500. Would a signing bonus or an extra remote day help bridge the gap?",
          speakerTranslation: "Podríamos subir la base a $76,500. ¿Un bono de bienvenida o un día remoto extra ayudaría a cerrar la brecha?",
          promptHint: {
            es: "Responde positivamente y negocia el paquete completo (base + bono o día remoto).",
            en: "Respond constructively to the base bump plus signing bonus or remote flexibility.",
          },
          choices: [
            {
              text: "I really appreciate you stretching to $76,500! If we could pair that with a $3,000 signing bonus—or three remote days a week—I'd be ready to sign right away.",
              tone: { type: "best", es: "Ganar-Ganar", en: "Win-Win Close" },
              keywords: ["appreciate", "76,500", "signing bonus", "remote", "ready to sign"],
              reaction: "I love that clarity! I can get approval for $76,500 plus a $3,000 signing bonus today.",
              upgrade: "“If we could pair X with Y, I'd be ready to sign” gives the recruiter a clear green light to fight for you.",
            },
            {
              text: "An extra remote day sounds great along with $76,500.",
              tone: { type: "ok", es: "Muy bien", en: "Good Agreement" },
              keywords: ["remote", "great", "76,500", "sounds good"],
              reaction: "Awesome—three remote days and $76,500 base is totally doable!",
              upgrade: "Great flexibility! Negotiating non-salary perks is a major pro move.",
            },
            {
              text: "No, I only care about base salary.",
              tone: { type: "risky", es: "Inflexible", en: "Rigid" },
              keywords: ["only", "base", "no"],
              reaction: "I understand. Let me check with finance, though $76,500 is likely our firm cap.",
              upgrade: "Even if base matters most, say “Base is my top priority, though I'm open to seeing the full offer in writing.”",
            },
          ],
        },
        {
          checklistIdx: 3,
          starStage: "Closing",
          speakerLine: "I'll send the updated written offer over by 4 PM today. Any other questions before we wrap up?",
          speakerTranslation: "Te enviaré la oferta actualizada por escrito hoy antes de las 4 PM. ¿Alguna otra pregunta antes de cerrar?",
          promptHint: {
            es: "Agradece, confirma cuándo revisarás la oferta y cierra con entusiasmo.",
            en: "Thank Elena, confirm when you'll review it, and close warmly.",
          },
          choices: [
            {
              text: "None at all—thank you for working with me on this, Elena! I'll review it tonight and get back to you tomorrow morning.",
              tone: { type: "best", es: "Impecable", en: "Polished Finish" },
              keywords: ["thank", "working with me", "review", "tomorrow", "tonight"],
              reaction: "Sounds like a plan! Talk to you tomorrow—so excited to welcome you aboard.",
              upgrade: "Confirming a clear response timeline shows reliability from day one.",
            },
            {
              text: "No questions, thanks! I'll look for your email.",
              tone: { type: "ok", es: "Amable", en: "Polite" },
              keywords: ["no questions", "thanks", "email"],
              reaction: "Great, keep an eye on your inbox!",
              upgrade: "Clean and polite.",
            },
            {
              text: "Okay, send it fast.",
              tone: { type: "risky", es: "Poco profesional", en: "Unprofessional" },
              keywords: ["send", "fast"],
              reaction: "Will do. Have a good afternoon.",
              upgrade: "Never rush a hiring partner—use “I'll keep an eye out for it, thank you!”",
            },
          ],
        },
      ],
    },

    /* ======================================================================
       CATEGORY 3: MOCK PHONE & SUPPORT CALLS (phone)
       ====================================================================== */
    {
      id: "doctor-appointment-call",
      category: "phone",
      mode: "call",
      level: "a2",
      levelBadge: "A1–A2",
      duration: "3 min",
      avatar: "🩺",
      persona: { name: "Clinic Front Desk", role: { es: "Recepción médica", en: "Medical Receptionist" } },
      title: { es: "Agendar una cita médica por teléfono", en: "Booking a Doctor's Appointment" },
      setting: {
        es: "Llamas a tu clínica porque llevas 3 días con dolor de garganta y fiebre leve. Quieres una cita mañana por la mañana.",
        en: "You're calling your clinic because you've had a sore throat and mild fever for 3 days. You want an appointment tomorrow morning.",
      },
      goal: {
        es: "Pedir una cita, explicar tus síntomas brevemente y confirmar día, hora y nombre.",
        en: "Request an appointment, explain symptoms briefly, and confirm date, time, and name.",
      },
      keyPhrases: [
        { en: "I'd like to schedule an appointment.", es: "Me gustaría agendar una cita." },
        { en: "I've had a sore throat for three days.", es: "He tenido dolor de garganta por tres días." },
        { en: "Do you have anything available tomorrow morning?", es: "¿Tienen algo disponible mañana en la mañana?" },
        { en: "10:30 works great, thank you.", es: "Las 10:30 me queda muy bien, gracias." },
      ],
      checklist: [
        { es: "Indicar motivo de la llamada", en: "State the purpose of the call" },
        { es: "Describir síntomas y duración", en: "Describe symptoms & duration" },
        { es: "Elegir un horario disponible", en: "Choose an available time slot" },
        { es: "Confirmar datos y despedirse", en: "Confirm details & close politely" },
      ],
      turns: [
        {
          checklistIdx: 0,
          speakerLine: "Good morning, Bayview Family Clinic, this is Lisa speaking. How may I help you?",
          speakerTranslation: "Buenos días, Clínica Familiar Bayview, habla Lisa. ¿En qué puedo ayudarle?",
          promptHint: {
            es: "Di que te gustaría agendar una cita con el médico.",
            en: "Say you'd like to schedule an appointment with a doctor.",
          },
          choices: [
            {
              text: "Hi Lisa, I'd like to schedule an appointment with a doctor, please.",
              tone: { type: "best", es: "Claro y natural", en: "Clear & Natural" },
              keywords: ["schedule", "book", "make", "appointment", "doctor", "please"],
              reaction: "I'd be happy to help with that. Are you an existing patient, and what's the reason for your visit?",
              upgrade: "“Schedule an appointment” or “book an appointment” are the standard phrases.",
            },
            {
              text: "Hello, I need to see a doctor soon.",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["need", "see", "doctor"],
              reaction: "Sure, let's get you in. What symptoms are you having?",
              upgrade: "Totally understandable! Adding “I'd like to make an appointment” sounds even smoother.",
            },
            {
              text: "Doctor appointment tomorrow.",
              tone: { type: "risky", es: "Incompleto", en: "Incomplete" },
              keywords: ["doctor", "tomorrow"],
              reaction: "Okay, I can check tomorrow's schedule. What brings you in?",
              upgrade: "Use a full polite opener: “Hi, I'd like to book an appointment for tomorrow.”",
            },
          ],
        },
        {
          checklistIdx: 1,
          speakerLine: "Could you briefly tell me what symptoms you're having so I book the right visit type?",
          speakerTranslation: "¿Podría decirme brevemente qué síntomas tiene para agendar el tipo de consulta correcto?",
          promptHint: {
            es: "Explica que tienes dolor de garganta (sore throat) y fiebre leve desde hace 3 días.",
            en: "Mention a sore throat and mild fever for three days.",
          },
          choices: [
            {
              text: "I've had a sore throat and a mild fever for three days.",
              tone: { type: "best", es: "Exacto", en: "Exact Medical Everyday English" },
              keywords: ["sore throat", "fever", "three days", "3 days", "throat"],
              reaction: "I'm sorry you're not feeling well. Let's definitely get you seen quickly.",
              upgrade: "Using Present Perfect (“I've had… for three days”) is the exact tense for ongoing symptoms.",
            },
            {
              text: "My throat hurts and I have a little fever since Monday.",
              tone: { type: "ok", es: "Muy claro", en: "Very Clear" },
              keywords: ["throat", "hurts", "fever", "since"],
              reaction: "Got it—we'll book a quick sick visit for you.",
              upgrade: "Great clarity! “I've had a sore throat” is the most common native phrasing.",
            },
            {
              text: "Sick. Throat bad.",
              tone: { type: "risky", es: "Muy básico", en: "Too Basic" },
              keywords: ["sick", "throat", "bad"],
              reaction: "Okay, a sore throat—let me check our open slots.",
              upgrade: "Practice the key chunk: “I have a sore throat and a mild fever.”",
            },
          ],
        },
        {
          checklistIdx: 2,
          speakerLine: "We have an opening tomorrow at 10:30 AM or 2:15 PM. Which one works better for you?",
          speakerTranslation: "Tenemos un espacio mañana a las 10:30 AM o a las 2:15 PM. ¿Cuál le queda mejor?",
          promptHint: {
            es: "Elige el horario de las 10:30 AM.",
            en: "Pick the 10:30 AM slot.",
          },
          choices: [
            {
              text: "Tomorrow at 10:30 AM works great for me, thank you!",
              tone: { type: "best", es: "Natural", en: "Natural" },
              keywords: ["10:30", "morning", "works", "great", "tomorrow"],
              reaction: "Wonderful, I've got you down for 10:30 AM tomorrow with Dr. Patel.",
              upgrade: "“[Time] works great for me” is the #1 phrase for confirming appointments.",
            },
            {
              text: "10:30 in the morning, please.",
              tone: { type: "ok", es: "Claro y educado", en: "Clear & Polite" },
              keywords: ["10:30", "morning", "please"],
              reaction: "All booked for 10:30 AM!",
              upgrade: "Short, clear, and polite—great job.",
            },
            {
              text: "First one.",
              tone: { type: "risky", es: "Poco claro por teléfono", en: "Unclear on Phone" },
              keywords: ["first"],
              reaction: "Just to confirm, that's 10:30 AM tomorrow?",
              upgrade: "On phone calls, always repeat the actual time (“10:30 AM”) to avoid misunderstandings.",
            },
          ],
        },
        {
          checklistIdx: 3,
          speakerLine: "Please arrive 10 minutes early with your ID and insurance card. Is there anything else I can help with?",
          speakerTranslation: "Por favor llegue 10 minutos antes con su identificación y tarjeta de seguro. ¿Algo más en lo que pueda ayudarle?",
          promptHint: {
            es: "Confirma que llevarás todo y despídete amablemente.",
            en: "Confirm you'll bring everything and thank Lisa.",
          },
          choices: [
            {
              text: "Got it, I'll bring both. That's all—thank you so much for your help!",
              tone: { type: "best", es: "Perfecto", en: "Perfect" },
              keywords: ["got it", "bring", "that's all", "thank you", "thanks"],
              reaction: "You're very welcome! Feel better soon, and we'll see you tomorrow.",
              upgrade: "“Got it… That's all, thank you!” is crisp, warm phone etiquette.",
            },
            {
              text: "No, thank you. Goodbye!",
              tone: { type: "ok", es: "Correcto", en: "Polite" },
              keywords: ["no", "thank you", "goodbye"],
              reaction: "Take care, goodbye!",
              upgrade: "Polite and clear.",
            },
            {
              text: "Okay bye.",
              tone: { type: "risky", es: "Muy seco", en: "Abrupt" },
              keywords: ["okay", "bye"],
              reaction: "Bye now!",
              upgrade: "Add a quick “Thanks for your help!” before hanging up.",
            },
          ],
        },
      ],
    },

    {
      id: "billing-support-call",
      category: "phone",
      mode: "call",
      level: "b2",
      levelBadge: "B1–B2",
      duration: "4 min",
      avatar: "🎧",
      persona: { name: "Devon", role: { es: "Soporte de Facturación", en: "Billing Support Agent" } },
      title: { es: "Reclamar un cobro duplicado", en: "Resolving a Duplicate Charge" },
      setting: {
        es: "Tu proveedor de internet te cobró dos veces $59 este mes. Llamas para verificar tu cuenta y pedir el reembolso del cargo extra.",
        en: "Your internet provider charged you $59 twice this month. Call support to verify your account and get the duplicate fee refunded.",
      },
      goal: {
        es: "Explicar el cobro duplicado con calma, verificar tu cuenta y pedir número de confirmación.",
        en: "Explain the duplicate charge calmly, verify your account, and request a confirmation number.",
      },
      keyPhrases: [
        { en: "I'm calling about a duplicate charge on my bill.", es: "Llamo por un cobro duplicado en mi factura." },
        { en: "I was billed twice for $59 on the 12th.", es: "Me cobraron dos veces $59 el día 12." },
        { en: "Could you confirm when the refund will appear?", es: "¿Podría confirmar cuándo aparecerá el reembolso?" },
        { en: "Could I get a reference number for this call?", es: "¿Me podría dar un número de referencia para esta llamada?" },
      ],
      checklist: [
        { es: "Explicar el cobro duplicado con claridad", en: "Explain the duplicate charge clearly" },
        { es: "Confirmar verificación de cuenta", en: "Complete account verification" },
        { es: "Pedir plazo del reembolso", en: "Ask for the refund timeline" },
        { es: "Solicitar número de referencia", en: "Request a confirmation/reference number" },
      ],
      turns: [
        {
          checklistIdx: 0,
          speakerLine: "Thank you for calling NovaNet Billing Support, my name is Devon. How can I assist you today?",
          speakerTranslation: "Gracias por llamar a Soporte de Facturación de NovaNet, mi nombre es Devon. ¿Cómo puedo ayudarle hoy?",
          promptHint: {
            es: "Explica que ves un cobro duplicado de $59 en tu estado de cuenta.",
            en: "Explain that you see a duplicate $59 charge on your statement.",
          },
          choices: [
            {
              text: "Hi Devon, I'm calling about a duplicate charge on my latest bill—I was charged $59 twice.",
              tone: { type: "best", es: "Claro y directo", en: "Clear & Calm" },
              keywords: ["calling about", "duplicate", "charge", "twice", "59", "bill"],
              reaction: "Oh, I'm sorry about that! Let's get that sorted out right away.",
              upgrade: "“I'm calling about…” + exact amount immediately equips the agent to help.",
            },
            {
              text: "Hello, there's a mistake on my bill. You charged me two times.",
              tone: { type: "ok", es: "Comprensible", en: "Clear" },
              keywords: ["mistake", "bill", "charged", "two times", "twice"],
              reaction: "I apologize for the mix-up—let me pull up your account to check.",
              upgrade: "Good! Using “duplicate charge” is the exact banking/billing term.",
            },
            {
              text: "Why did you steal $59 from my bank account?!",
              tone: { type: "risky", es: "Agresivo", en: "Hostile" },
              keywords: ["steal", "stole", "why"],
              reaction: "I completely understand why you're upset. Let me check your account so we can fix it.",
              upgrade: "Staying calm with support agents gets faster escalations and better solutions.",
            },
          ],
        },
        {
          checklistIdx: 1,
          speakerLine: "To verify your account, could you confirm your email address and the last four digits of the card on file?",
          speakerTranslation: "Para verificar su cuenta, ¿podría confirmar su correo y los últimos cuatro dígitos de la tarjeta registrada?",
          promptHint: {
            es: "Confirma los datos de verificación de forma clara (puedes usar datos de ejemplo).",
            en: "Provide your sample email and last four digits clearly.",
          },
          choices: [
            {
              text: "Sure—the email is alex.rivera@example.com, and the last four digits are 4-8-2-1.",
              tone: { type: "best", es: "Fácil de entender", en: "Easy to Hear on Phone" },
              keywords: ["email", "last four", "digits", "4821", "4-8-2-1", "sure"],
              reaction: "Thank you! Yes, I see both $59 transactions from the 12th. That was definitely a system glitch.",
              upgrade: "Speaking digits one by one (“four-eight-two-one”) prevents phone errors.",
            },
            {
              text: "Yes, it's alex.rivera@example.com and 4821.",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["yes", "example", "4821"],
              reaction: "Got it, thank you. I see the duplicate $59 charge right here.",
              upgrade: "Nicely done!",
            },
            {
              text: "Why do you need that? Just fix it.",
              tone: { type: "risky", es: "Bloquea el proceso", en: "Stalls Verification" },
              keywords: ["why", "just fix"],
              reaction: "For your security I have to verify before issuing a refund—just the last four digits is all I need.",
              upgrade: "Verification is mandatory; cooperating quickly gets your refund faster.",
            },
          ],
        },
        {
          checklistIdx: 2,
          speakerLine: "I've just reversed the duplicate $59 charge on our end. Would you like me to email the confirmation?",
          speakerTranslation: "Acabo de revertir el cobro duplicado de $59 de nuestro lado. ¿Le gustaría que envíe la confirmación por correo?",
          promptHint: {
            es: "Acepta la confirmación por correo y pregunta en cuántos días hábiles se verá reflejado.",
            en: "Accept the email confirmation and ask when the refund will appear.",
          },
          choices: [
            {
              text: "Yes, please! And could you confirm how many business days it will take to show up on my statement?",
              tone: { type: "best", es: "Proactivo", en: "Proactive & Polite" },
              keywords: ["yes", "business days", "how long", "when", "appear", "show up", "statement"],
              reaction: "It typically posts within 3 to 5 business days, and the email is already on its way.",
              upgrade: "Asking “how many business days to show up on my statement” is fluent real-world English.",
            },
            {
              text: "Yes, send the email. When do I get my money?",
              tone: { type: "ok", es: "Directo", en: "Direct" },
              keywords: ["email", "when", "money", "refund"],
              reaction: "You'll see it back in your account in 3 to 5 business days.",
              upgrade: "Clear question! “When will the refund post?” sounds even more polished.",
            },
            {
              text: "Okay, thanks.",
              tone: { type: "ok", es: "Faltó confirmar plazo", en: "Missed Timeline Check" },
              keywords: ["okay", "thanks"],
              reaction: "Great—just so you know, it takes 3 to 5 business days to post.",
              upgrade: "Always ask for the refund timeline so you know when to follow up.",
            },
          ],
        },
        {
          checklistIdx: 3,
          speakerLine: "Is there anything else I can take care of for you today?",
          speakerTranslation: "¿Hay algo más de lo que me pueda encargar hoy?",
          promptHint: {
            es: "Pide un número de referencia/ticket por seguridad y despídete amablemente.",
            en: "Ask for a reference number for your records and thank Devon.",
          },
          choices: [
            {
              text: "Just one last thing—could I get a reference number for this call? Thank you so much for sorting it out!",
              tone: { type: "best", es: "Nivel experto", en: "Pro Caller Move" },
              keywords: ["reference", "number", "ticket", "confirmation", "thank"],
              reaction: "Of course! Your reference number is NV-8042. Thanks for calling NovaNet, have a great day!",
              upgrade: "Asking for a reference number + “Thanks for sorting it out” is peak real-world fluency.",
            },
            {
              text: "Can you give me a ticket number, please? Thanks!",
              tone: { type: "ok", es: "Muy bien", en: "Good" },
              keywords: ["ticket", "number", "please", "thanks"],
              reaction: "Sure thing, it's NV-8042. Have a great afternoon!",
              upgrade: "Great habit on any support call!",
            },
            {
              text: "No, bye.",
              tone: { type: "risky", es: "Sin comprobante", en: "No Reference Saved" },
              keywords: ["no", "bye"],
              reaction: "Thanks for calling, goodbye!",
              upgrade: "Always grab a reference number on billing calls just in case.",
            },
          ],
        },
      ],
    },

    {
      id: "reschedule-client-call",
      category: "phone",
      mode: "call",
      level: "c1",
      levelBadge: "B2–C1",
      duration: "3–4 min",
      avatar: "📅",
      persona: { name: "Claire Bennett", role: { es: "Socia / Cliente", en: "Client Director" } },
      title: { es: "Reprogramar una reunión con un cliente", en: "Rescheduling a Client Meeting" },
      setting: {
        es: "Surgió una urgencia operativa y necesitas mover la llamada de hoy a las 2 PM para mañana. Debes disculparte brevemente y proponer 2 opciones.",
        en: "An urgent issue came up and you need to move today's 2 PM call to tomorrow. Apologize concisely and offer 2 clear options.",
      },
      goal: {
        es: "Disculparte sin dar excusas largas, ofrecer dos horarios concretos y enviar la nueva invitación.",
        en: "Apologize concisely, propose two concrete slots, and confirm the updated calendar invite.",
      },
      keyPhrases: [
        { en: "I'm so sorry for the short notice, but something urgent came up.", es: "Disculpa el aviso con tan poca anticipación, pero surgió algo urgente." },
        { en: "Would it be possible to push our 2 PM call to tomorrow?", es: "¿Sería posible mover nuestra llamada de las 2 PM a mañana?" },
        { en: "I'm wide open at 10 AM or 3 PM—do either of those work?", es: "Tengo disponibilidad a las 10 AM o 3 PM, ¿alguno te funciona?" },
        { en: "I'll send over the updated calendar invite right away.", es: "Te envío la invitación actualizada de inmediato." },
      ],
      checklist: [
        { es: "Disculparse por el poco aviso", en: "Apologize for the short notice" },
        { es: "Proponer 2 horarios concretos", en: "Offer 2 concrete time slots" },
        { es: "Confirmar agenda o envío previo", en: "Confirm agenda / pre-read" },
        { es: "Enviar invitación actualizada", en: "Confirm updated calendar invite" },
      ],
      turns: [
        {
          checklistIdx: 0,
          speakerLine: "Hi! Claire speaking. Everything okay ahead of our 2 o'clock?",
          speakerTranslation: "¡Hola! Habla Claire. ¿Todo bien antes de nuestra llamada de las 2?",
          promptHint: {
            es: "Discúlpate por el poco aviso y pregunta si pueden mover la llamada a mañana.",
            en: "Apologize for the short notice and ask to move the call to tomorrow.",
          },
          choices: [
            {
              text: "Hi Claire, I'm so sorry for the short notice, but an urgent operational issue just came up. Would it be possible to push our 2 PM call to tomorrow?",
              tone: { type: "best", es: "Profesional y respetuoso", en: "Respectful & Crisp" },
              keywords: ["sorry", "short notice", "urgent", "push", "move", "reschedule", "tomorrow"],
              reaction: "No worries at all, these things happen! Let me pull up my calendar for tomorrow.",
              upgrade: "“Sorry for the short notice” + “push our call to tomorrow” is classic business English.",
            },
            {
              text: "Hi Claire, sorry, I have an emergency and can't make it at 2. Can we talk tomorrow?",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["sorry", "emergency", "can't make it", "tomorrow"],
              reaction: "Sure, I hope everything gets resolved! What time tomorrow?",
              upgrade: "Clear and human! Saying “urgent issue” instead of “emergency” avoids unnecessary alarm.",
            },
            {
              text: "I can't do 2 PM today. Let's do tomorrow.",
              tone: { type: "risky", es: "Poco cortés", en: "Too Abrupt for a Client" },
              keywords: ["can't", "tomorrow"],
              reaction: "Oh—okay, let me see if I even have room tomorrow.",
              upgrade: "Always acknowledge the inconvenience with “I'm sorry for the short notice”.",
            },
          ],
        },
        {
          checklistIdx: 1,
          speakerLine: "Tomorrow is a bit tight, actually. What times do you have open?",
          speakerTranslation: "Mañana está un poco apretado, la verdad. ¿Qué horarios tienes libres?",
          promptHint: {
            es: "Propón dos horarios específicos (10:00 AM o 3:00 PM) para facilitar la decisión.",
            en: "Propose two specific time slots (10 AM or 3 PM).",
          },
          choices: [
            {
              text: "I'm free at 10:00 AM or 3:00 PM your time—do either of those work for you?",
              tone: { type: "best", es: "Considerado y práctico", en: "Considerate & Practical" },
              keywords: ["10", "3", "either", "work", "your time", "free", "open"],
              reaction: "10:00 AM works perfectly! Let's lock that in.",
              upgrade: "Specifying “your time” prevents time-zone mix-ups and shows high professionalism.",
            },
            {
              text: "How about 10 AM or 3 PM?",
              tone: { type: "ok", es: "Directo", en: "Direct" },
              keywords: ["10", "3", "how about"],
              reaction: "Let's do 10 AM!",
              upgrade: "Concise and effective—offering 2 options saves back-and-forth.",
            },
            {
              text: "Whenever you want, just tell me.",
              tone: { type: "risky", es: "Pasivo", en: "Creates Extra Work" },
              keywords: ["whenever", "tell me"],
              reaction: "Hmm, okay, I can squeeze in 10:00 AM if that works.",
              upgrade: "Proposing 2 concrete slots makes scheduling effortless for busy clients.",
            },
          ],
        },
        {
          checklistIdx: 2,
          speakerLine: "10 AM is great. Do you think you can still share the slide deck beforehand so I can glance at it?",
          speakerTranslation: "Las 10 AM está genial. ¿Crees que aún puedas compartir la presentación antes para darle un vistazo?",
          promptHint: {
            es: "Confirma que enviarás la presentación esta tarde antes de las 5 PM.",
            en: "Confirm you'll send the deck by 5 PM today.",
          },
          choices: [
            {
              text: "Absolutely—I'll email the deck over by 5 PM today so you have plenty of time to review it.",
              tone: { type: "best", es: "Confiable", en: "Reliable & Proactive" },
              keywords: ["absolutely", "email", "send", "deck", "5", "today", "review"],
              reaction: "Fantastic, that'll make tomorrow's call super productive.",
              upgrade: "Committing to a specific delivery time (“by 5 PM today”) rebuilds trust instantly.",
            },
            {
              text: "Yes, I'll send it later today.",
              tone: { type: "ok", es: "Bien", en: "Good" },
              keywords: ["yes", "send", "later", "today"],
              reaction: "Great, thanks!",
              upgrade: "Adding a concrete time (“by 5 PM”) sounds even more dependable.",
            },
            {
              text: "I'll try, maybe tonight.",
              tone: { type: "risky", es: "Inseguro", en: "Uncertain" },
              keywords: ["try", "maybe"],
              reaction: "Okay, even a quick summary would help.",
              upgrade: "Avoid “I'll try” with clients; commit to a realistic time you can actually hit.",
            },
          ],
        },
        {
          checklistIdx: 3,
          speakerLine: "Perfect. Will you update the calendar invite?",
          speakerTranslation: "Perfecto. ¿Actualizas tú la invitación del calendario?",
          promptHint: {
            es: "Confirma que enviarás la invitación actualizada de inmediato y agradece su flexibilidad.",
            en: "Confirm you'll update the invite right away and thank her for her flexibility.",
          },
          choices: [
            {
              text: "I'll send the updated invite right after we hang up. Thanks again for your flexibility, Claire!",
              tone: { type: "best", es: "Cierre ejecutivo", en: "Executive Closing" },
              keywords: ["updated", "invite", "hang up", "right away", "flexibility", "thanks"],
              reaction: "Anytime! Good luck with everything today, and talk at 10 tomorrow.",
              upgrade: "“Thanks for your flexibility” is far more positive than apologizing a third time.",
            },
            {
              text: "Yes, I'll update it now. Talk tomorrow!",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["yes", "update", "now", "tomorrow"],
              reaction: "Sounds good, talk tomorrow!",
              upgrade: "Clean and efficient.",
            },
            {
              text: "Sure, bye.",
              tone: { type: "risky", es: "Muy seco", en: "Too Brief" },
              keywords: ["sure", "bye"],
              reaction: "Bye!",
              upgrade: "Thank the client for accommodating the change before ending the call.",
            },
          ],
        },
      ],
    },

    /* ======================================================================
       CATEGORY 4: TRAVEL & EMERGENCIES (travel)
       ====================================================================== */
    {
      id: "hotel-noisy-room",
      category: "travel",
      mode: "scene",
      level: "b1",
      levelBadge: "A2–B1",
      duration: "3 min",
      avatar: "🏨",
      persona: { name: "Carlos", role: { es: "Recepcionista de Hotel", en: "Hotel Front Desk" } },
      title: { es: "Cambiar de habitación en el hotel", en: "Hotel Check-In: Noisy Room" },
      setting: {
        es: "Acabas de entrar a tu habitación (408), pero el aire acondicionado hace mucho ruido y da hacia una avenida muy transitada.",
        en: "You just checked into room 408, but the AC is rattling loudly and the window faces a noisy main road.",
      },
      goal: {
        es: "Reportar el problema con cortesía, pedir una habitación más tranquila y confirmar las llaves.",
        en: "Report the noise politely, ask for a quieter room, and confirm the key swap.",
      },
      keyPhrases: [
        { en: "Excuse me, there's a bit of an issue with my room.", es: "Disculpe, hay un pequeño problema con mi habitación." },
        { en: "The air conditioner is making a loud rattling noise.", es: "El aire acondicionado hace un ruido fuerte." },
        { en: "Would it be possible to switch to a quieter room?", es: "¿Sería posible cambiarme a una habitación más tranquila?" },
        { en: "I really appreciate it!", es: "¡Se lo agradezco mucho!" },
      ],
      checklist: [
        { es: "Indicar tu número de habitación", en: "Mention your room number" },
        { es: "Describir el problema del ruido/AC", en: "Describe the noise/AC issue" },
        { es: "Pedir cambio a habitación tranquila", en: "Request a quieter room politely" },
        { es: "Confirmar nuevas llaves y agradecer", en: "Confirm new keys & thank staff" },
      ],
      turns: [
        {
          checklistIdx: 0,
          speakerLine: "Good evening! Welcome back to the front desk. How is everything in room 408?",
          speakerTranslation: "¡Buenas noches! Bienvenido de vuelta a recepción. ¿Cómo está todo en la habitación 408?",
          promptHint: {
            es: "Menciona con amabilidad que hay un problema con el ruido en la habitación 408.",
            en: "Politely mention there's a noise issue in room 408.",
          },
          choices: [
            {
              text: "Hi! Everything looks clean, but there's a bit of an issue with the noise in room 408.",
              tone: { type: "best", es: "Amable y efectivo", en: "Polite & Effective" },
              keywords: ["issue", "problem", "noise", "noisy", "408", "room"],
              reaction: "Oh, I'm so sorry to hear that! What's causing the noise?",
              upgrade: "“There's a bit of an issue with…” softens a complaint so staff are eager to help.",
            },
            {
              text: "Hello, my room 408 is very noisy and I can't sleep.",
              tone: { type: "ok", es: "Directo", en: "Direct" },
              keywords: ["noisy", "408", "sleep", "loud"],
              reaction: "I completely understand—we definitely want you to get a good night's rest. Is it from the street?",
              upgrade: "Clear and understandable!",
            },
            {
              text: "This room is terrible. Fix it.",
              tone: { type: "risky", es: "Rudo", en: "Rude" },
              keywords: ["terrible", "fix"],
              reaction: "I apologize for the inconvenience. Could you tell me what's wrong?",
              upgrade: "Describing the *problem* (not insulting the hotel) gets upgrades way faster.",
            },
          ],
        },
        {
          checklistIdx: 1,
          speakerLine: "Is the noise coming from the hallway, or is something in the room acting up?",
          speakerTranslation: "¿El ruido viene del pasillo o algo dentro de la habitación está fallando?",
          promptHint: {
            es: "Explica que el aire acondicionado hace mucho ruido y además se escucha el tráfico.",
            en: "Explain that the AC is loud and the room faces the busy street.",
          },
          choices: [
            {
              text: "The air conditioner is making a loud rattling noise, and it also faces the main road.",
              tone: { type: "best", es: "Muy descriptivo", en: "Clear & Descriptive" },
              keywords: ["air conditioner", "ac", "noise", "loud", "road", "street", "traffic"],
              reaction: "Ah, I'll have maintenance check that AC unit right away. Let me see what else we have open.",
              upgrade: "“Faces the main road” is a natural phrase for hotel room orientation.",
            },
            {
              text: "The AC is very loud and there is a lot of traffic outside.",
              tone: { type: "ok", es: "Muy claro", en: "Very Clear" },
              keywords: ["ac", "loud", "traffic", "outside"],
              reaction: "Got it—that's definitely not ideal for sleeping.",
              upgrade: "Very clear! Great job explaining both causes.",
            },
            {
              text: "Air machine broken and cars.",
              tone: { type: "risky", es: "Incompleto", en: "Incomplete" },
              keywords: ["broken", "cars", "air"],
              reaction: "Sounds like the AC and street noise—let me check our availability.",
              upgrade: "Use “The air conditioner (AC) is too loud” and “street traffic”.",
            },
          ],
        },
        {
          checklistIdx: 2,
          speakerLine: "We have a quiet room on the 6th floor facing the courtyard. Would you like to move there?",
          speakerTranslation: "Tenemos una habitación tranquila en el 6.º piso con vista al patio interior. ¿Le gustaría cambiarse allí?",
          promptHint: {
            es: "Acepta con entusiasmo y pregunta si necesitas bajar tus maletas ahora.",
            en: "Accept gratefully and confirm the move.",
          },
          choices: [
            {
              text: "That sounds wonderful—I'd love to switch to the 6th floor! Should I bring my bags down right now?",
              tone: { type: "best", es: "Cálido y práctico", en: "Warm & Practical" },
              keywords: ["wonderful", "switch", "move", "6th", "bags", "luggage", "love to"],
              reaction: "You can take these new keys straight up to 612, and just drop the old ones off whenever you pass by!",
              upgrade: "“Switch to [room/floor]” is the exact verb native speakers use.",
            },
            {
              text: "Yes, please! Thank you very much.",
              tone: { type: "ok", es: "Educado", en: "Polite" },
              keywords: ["yes", "please", "thank"],
              reaction: "Here are your new keys for room 612—quiet side of the building!",
              upgrade: "Polite and clear.",
            },
            {
              text: "Finally, give me the key.",
              tone: { type: "risky", es: "Impaciente", en: "Impatient" },
              keywords: ["finally", "give me", "key"],
              reaction: "Here you go, room 612. Hope it's much quieter for you.",
              upgrade: "Even if tired, “That sounds much better, thank you!” goes a long way.",
            },
          ],
        },
        {
          checklistIdx: 3,
          speakerLine: "Here are your keys for room 612. I've also added complimentary breakfast for tomorrow morning for the trouble!",
          speakerTranslation: "Aquí tiene sus llaves para la habitación 612. ¡También agregué desayuno de cortesía mañana por las molestias!",
          promptHint: {
            es: "Agradece el gesto y despídete cordialmente.",
            en: "Thank Carlos for the kind gesture and wish him a good night.",
          },
          choices: [
            {
              text: "Oh, that's so kind of you—I really appreciate it! Have a great night.",
              tone: { type: "best", es: "Excelente cierre", en: "Gracious Closing" },
              keywords: ["kind", "appreciate", "thank", "great night", "good night"],
              reaction: "My pleasure! Sleep well, and let us know if you need anything else.",
              upgrade: "“That's so kind of you—I really appreciate it!” is warm, authentic gratitude.",
            },
            {
              text: "Thank you so much! Good night.",
              tone: { type: "ok", es: "Muy amable", en: "Polite" },
              keywords: ["thank", "good night"],
              reaction: "Good night! Enjoy your stay.",
              upgrade: "Simple and gracious.",
            },
            {
              text: "Okay, thanks.",
              tone: { type: "ok", es: "Un poco frío", en: "A Bit Flat" },
              keywords: ["okay", "thanks"],
              reaction: "Have a restful evening!",
              upgrade: "When someone upgrades you or adds a perk, “I really appreciate it!” feels much warmer.",
            },
          ],
        },
      ],
    },

    {
      id: "airport-lost-baggage",
      category: "travel",
      mode: "scene",
      level: "b2",
      levelBadge: "B1–B2",
      duration: "3–4 min",
      avatar: "🧳",
      persona: { name: "Officer Taylor", role: { es: "Agente de Equipaje", en: "Baggage Claim Agent" } },
      title: { es: "Reportar maleta perdida en aeropuerto", en: "Lost Baggage Desk at the Airport" },
      setting: {
        es: "Aterrizaste de tu vuelo (AA 245) y tu maleta azul mediana nunca salió en la banda. Tienes el talón de equipaje y la dirección de tu hotel.",
        en: "Your flight (AA 245) landed, but your medium navy suitcase never arrived on the carousel. You have your bag tag and hotel address.",
      },
      goal: {
        es: "Reportar la maleta, describirla con precisión y coordinar entrega al hotel.",
        en: "Report the missing bag, describe it clearly, and arrange delivery to your hotel.",
      },
      keyPhrases: [
        { en: "My checked bag didn't come out on the carousel.", es: "Mi maleta documentada no salió en la banda." },
        { en: "Here is my baggage claim tag.", es: "Aquí está mi talón de equipaje." },
        { en: "It's a medium navy-blue hard-shell suitcase.", es: "Es una maleta rígida azul marino mediana." },
        { en: "Will the airline deliver it to my hotel?", es: "¿La aerolínea la enviará a mi hotel?" },
      ],
      checklist: [
        { es: "Reportar maleta faltante y vuelo", en: "Report missing bag & flight" },
        { es: "Describir color, tamaño y tipo", en: "Describe color, size & style" },
        { es: "Preguntar por entrega al hotel", en: "Arrange hotel delivery" },
        { es: "Pedir número de reporte/seguimiento", en: "Confirm claim tracking number" },
      ],
      turns: [
        {
          checklistIdx: 0,
          speakerLine: "Hi there—are you missing a bag from flight 245?",
          speakerTranslation: "Hola, ¿le falta una maleta del vuelo 245?",
          promptHint: {
            es: "Confirma que tu maleta no salió en la banda y entrega tu talón de equipaje.",
            en: "Confirm your checked bag didn't arrive and offer your claim tag.",
          },
          choices: [
            {
              text: "Yes, unfortunately—my checked bag didn't come out on the carousel. Here's my baggage claim tag.",
              tone: { type: "best", es: "Preciso y tranquilo", en: "Precise & Calm" },
              keywords: ["checked", "bag", "carousel", "tag", "245", "didn't"],
              reaction: "Thanks for having that handy. Let me scan the tag and trace where it is.",
              upgrade: "“Checked bag”, “carousel”, and “baggage claim tag” are the exact airport terms.",
            },
            {
              text: "Yes, my suitcase is missing. Here is my ticket.",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["suitcase", "missing", "ticket", "tag"],
              reaction: "Got it—let me scan the sticker on the back of your boarding pass.",
              upgrade: "Very clear! Calling it your “baggage claim tag” makes it even more precise.",
            },
            {
              text: "You lost my bag!",
              tone: { type: "risky", es: "A la defensiva", en: "Confrontational" },
              keywords: ["lost", "you"],
              reaction: "I'm sorry for the stress—let's scan your tag so we can locate it quickly.",
              upgrade: "Start with “My bag didn't arrive on the carousel” to keep things collaborative.",
            },
          ],
        },
        {
          checklistIdx: 1,
          speakerLine: "Good news—it was scanned in Dallas and is on the next flight tonight. Could you describe the suitcase for the report?",
          speakerTranslation: "Buenas noticias: se escaneó en Dallas y viene en el próximo vuelo esta noche. ¿Podría describir la maleta para el reporte?",
          promptHint: {
            es: "Describe tamaño (medium), color (navy blue) y material (hard-shell).",
            en: "Describe size (medium), color (navy blue), and type (hard-shell).",
          },
          choices: [
            {
              text: "It's a medium navy-blue hard-shell suitcase with four wheels and a bright yellow ribbon on the handle.",
              tone: { type: "best", es: "Descripción perfecta", en: "Textbook Description" },
              keywords: ["medium", "blue", "navy", "hard", "suitcase", "wheels", "ribbon"],
              reaction: "Super helpful—that yellow ribbon will make it easy to spot right away!",
              upgrade: "English adjective order: Size → Color → Material (“medium navy-blue hard-shell suitcase”).",
            },
            {
              text: "It's a medium blue suitcase, hard plastic.",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["medium", "blue", "suitcase", "hard"],
              reaction: "Got it, medium blue hard-shell—adding that to your file.",
              upgrade: "Clear and accurate!",
            },
            {
              text: "Blue bag, normal size.",
              tone: { type: "risky", es: "Muy genérico", en: "Too Generic" },
              keywords: ["blue", "normal"],
              reaction: "Is it soft fabric or hard-shell? Any tags or stickers on it?",
              upgrade: "Add distinguishing details (hard-shell, wheels, ribbon/tag) so staff find it fast.",
            },
          ],
        },
        {
          checklistIdx: 2,
          speakerLine: "It should land around 9 PM. Would you like us to courier it directly to your hotel?",
          speakerTranslation: "Debería aterrizar alrededor de las 9 PM. ¿Le gustaría que la enviemos directo a su hotel?",
          promptHint: {
            es: "Acepta el envío al hotel y pregunta si necesitas algún vale de artículos básicos.",
            en: "Accept hotel delivery and ask about overnight essentials or delivery timing.",
          },
          choices: [
            {
              text: "Yes, please! I'm staying at the Harbor Grand Hotel downtown. Do you happen to offer an overnight essentials kit as well?",
              tone: { type: "best", es: "Inteligente y cortés", en: "Savvy & Polite" },
              keywords: ["yes", "hotel", "deliver", "kit", "essentials", "voucher"],
              reaction: "Absolutely—we'll send it to the Harbor Grand tonight, and here's an amenity kit with toiletries.",
              upgrade: "“Do you happen to offer…” is a polite, native way to ask for perks or assistance.",
            },
            {
              text: "Yes, please send it to my hotel. Here is the address.",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["yes", "send", "hotel", "address"],
              reaction: "Perfect, I've entered your hotel address and phone number.",
              upgrade: "Clear and direct!",
            },
            {
              text: "I guess so.",
              tone: { type: "risky", es: "Poco claro", en: "Vague" },
              keywords: ["guess"],
              reaction: "Okay, just write your hotel name right here so the courier knows where to go.",
              upgrade: "Give a clear “Yes, please!” and confirm the hotel name.",
            },
          ],
        },
        {
          checklistIdx: 3,
          speakerLine: "Everything is filed! Here's your claim receipt with the online tracking code.",
          speakerTranslation: "¡Todo está registrado! Aquí tiene su comprobante con el código de rastreo en línea.",
          promptHint: {
            es: "Agradece la ayuda y confirma que usarás el código de rastreo.",
            en: "Thank the agent and confirm you'll track it online.",
          },
          choices: [
            {
              text: "Awesome, I'll keep an eye on the tracking code. Thanks so much for your help!",
              tone: { type: "best", es: "Cálido y fluido", en: "Warm & Fluent" },
              keywords: ["keep an eye", "tracking", "thanks", "thank you", "help"],
              reaction: "You're very welcome! Safe travels, and your bag will be with you soon.",
              upgrade: "“Keep an eye on…” is an awesome everyday phrasal expression.",
            },
            {
              text: "Thank you for helping me. Goodbye!",
              tone: { type: "ok", es: "Educado", en: "Polite" },
              keywords: ["thank", "help", "goodbye"],
              reaction: "My pleasure, have a smooth rest of your trip!",
              upgrade: "Polite and clear.",
            },
            {
              text: "Hope it doesn't get lost again.",
              tone: { type: "risky", es: "Sarcástico", en: "Sarcastic" },
              keywords: ["hope", "lost"],
              reaction: "We'll get it straight to your hotel tonight. Take care.",
              upgrade: "Ending positively leaves everyone feeling better after a travel hiccup.",
            },
          ],
        },
      ],
    },

    {
      id: "pharmacy-help-scene",
      category: "travel",
      mode: "scene",
      level: "a1",
      levelBadge: "A1–A2",
      duration: "2–3 min",
      avatar: "💊",
      persona: { name: "Dr. Hannah", role: { es: "Farmacéutica", en: "Pharmacist" } },
      title: { es: "Pedir ayuda en la farmacia", en: "Asking for Help at a Pharmacy" },
      setting: {
        es: "Estás de viaje y tienes alergia leve (estornudos y ojos llorosos). Quieres algo que NO te dé sueño porque vas a caminar todo el día.",
        en: "You're traveling and have mild seasonal allergies (sneezing, watery eyes). You want non-drowsy medicine because you're sightseeing all day.",
      },
      goal: {
        es: "Describir tus síntomas, pedir medicina que no dé sueño (non-drowsy) y preguntar la dosis.",
        en: "Describe symptoms, ask for non-drowsy medicine, and confirm dosage.",
      },
      keyPhrases: [
        { en: "Excuse me, could you recommend something for allergies?", es: "Disculpe, ¿podría recomendarme algo para alergias?" },
        { en: "I'd prefer something non-drowsy.", es: "Preferiría algo que no dé sueño." },
        { en: "How often should I take it?", es: "¿Cada cuánto debo tomarlo?" },
        { en: "Should I take it with food?", es: "¿Debo tomarlo con comida?" },
      ],
      checklist: [
        { es: "Pedir recomendación para alergias", en: "Ask for an allergy recommendation" },
        { es: "Pedir opción que NO dé sueño", en: "Request a non-drowsy option" },
        { es: "Preguntar cómo y cada cuánto tomarla", en: "Ask about dosage instructions" },
        { es: "Agradecer y despedirte", en: "Thank the pharmacist" },
      ],
      turns: [
        {
          checklistIdx: 0,
          speakerLine: "Hi there! Can I help you find something over the counter today?",
          speakerTranslation: "¡Hola! ¿Le puedo ayudar a encontrar algún medicamento de venta libre hoy?",
          promptHint: {
            es: "Pide una recomendación para alergias (estornudos y ojos llorosos).",
            en: "Ask for a recommendation for sneezing and watery eyes / allergies.",
          },
          choices: [
            {
              text: "Hi! Could you recommend something for seasonal allergies? I've been sneezing all morning.",
              tone: { type: "best", es: "Natural y claro", en: "Natural & Clear" },
              keywords: ["recommend", "allergies", "allergy", "sneezing", "eyes"],
              reaction: "Of course! We have a few great options right here.",
              upgrade: "“Could you recommend something for…?” works in pharmacies, restaurants, and shops!",
            },
            {
              text: "Hello, I need medicine for allergy.",
              tone: { type: "ok", es: "Comprensible", en: "Clear" },
              keywords: ["medicine", "allergy", "allergies"],
              reaction: "Sure thing! Are you sneezing or feeling congested?",
              upgrade: "Good! In English we usually say “for allergies” (plural).",
            },
            {
              text: "Give me allergy pills.",
              tone: { type: "risky", es: "Muy directo", en: "Too Direct" },
              keywords: ["give me", "pills"],
              reaction: "Let me show you our allergy section.",
              upgrade: "Swap “Give me…” for “Could you recommend…?” or “Do you have…?”.",
            },
          ],
        },
        {
          checklistIdx: 1,
          speakerLine: "Do you want a daytime formula, or something stronger for nighttime?",
          speakerTranslation: "¿Quiere una fórmula de día o algo más fuerte para la noche?",
          promptHint: {
            es: "Di que prefieres algo de día que NO dé sueño (non-drowsy).",
            en: "Ask for a daytime, non-drowsy option.",
          },
          choices: [
            {
              text: "A daytime formula, please—I'd prefer something non-drowsy since I'll be out walking all day.",
              tone: { type: "best", es: "Vocabulario exacto", en: "Exact Pharmacy Vocab" },
              keywords: ["daytime", "non-drowsy", "sleepy", "walking", "day"],
              reaction: "Then this 24-hour non-drowsy tablet is your best bet.",
              upgrade: "“Non-drowsy” is the exact word printed on medicine boxes in English.",
            },
            {
              text: "Daytime, please. Something that doesn't make me sleepy.",
              tone: { type: "ok", es: "Muy claro", en: "Very Clear" },
              keywords: ["daytime", "sleepy", "tired", "sleep"],
              reaction: "Got it—this non-drowsy option won't make you tired at all.",
              upgrade: "Awesome circumlocution! Learning “non-drowsy” makes it even faster.",
            },
            {
              text: "No sleep pills.",
              tone: { type: "risky", es: "Confuso", en: "Could Be Misunderstood" },
              keywords: ["no sleep"],
              reaction: "Oh, you mean something that won't make you drowsy? This one is great for daytime.",
              upgrade: "Use “non-drowsy” or “doesn't make me sleepy” so it isn't confused with sleeping pills.",
            },
          ],
        },
        {
          checklistIdx: 2,
          speakerLine: "Here you go—this box has 10 tablets. Do you have any questions about how to take it?",
          speakerTranslation: "Aquí tiene, esta caja trae 10 tabletas. ¿Tiene alguna pregunta sobre cómo tomarla?",
          promptHint: {
            es: "Pregunta cada cuánto se toma y si debe tomarse con comida.",
            en: "Ask how often to take it and whether to take it with food.",
          },
          choices: [
            {
              text: "Yes—how often should I take it, and should I take it with food?",
              tone: { type: "best", es: "Pregunta completa", en: "Complete & Natural" },
              keywords: ["how often", "take", "food", "water", "much", "many"],
              reaction: "Just one tablet every 24 hours with a glass of water—with or without food is totally fine!",
              upgrade: "“How often should I take it?” is an essential health question.",
            },
            {
              text: "How many pills per day?",
              tone: { type: "ok", es: "Claro", en: "Clear" },
              keywords: ["how many", "pills", "day", "tablet"],
              reaction: "Just one tablet once a day!",
              upgrade: "Clear and practical!",
            },
            {
              text: "No, I'll read later.",
              tone: { type: "ok", es: "Breve", en: "Brief" },
              keywords: ["no", "read"],
              reaction: "Sounds good—just remember it's one tablet every 24 hours.",
              upgrade: "Asking the pharmacist directly is great listening practice and ensures safety.",
            },
          ],
        },
        {
          checklistIdx: 3,
          speakerLine: "You can pay right at the front register. Hope you feel better and enjoy your trip!",
          speakerTranslation: "Puede pagar en la caja principal. ¡Espero que se sienta mejor y disfrute su viaje!",
          promptHint: {
            es: "Agradece mucho la ayuda y despídete.",
            en: "Thank the pharmacist warmly.",
          },
          choices: [
            {
              text: "Thank you so much for your help! Have a wonderful day.",
              tone: { type: "best", es: "Amable y natural", en: "Warm & Natural" },
              keywords: ["thank", "thanks", "help", "wonderful", "great day"],
              reaction: "You're very welcome! Take care.",
              upgrade: "Warm, natural, and effortless.",
            },
            {
              text: "Thanks! Goodbye.",
              tone: { type: "ok", es: "Educado", en: "Polite" },
              keywords: ["thanks", "goodbye", "bye"],
              reaction: "Take care!",
              upgrade: "Polite and friendly.",
            },
            {
              text: "Ok.",
              tone: { type: "risky", es: "Frío", en: "Abrupt" },
              keywords: ["ok"],
              reaction: "Have a good one!",
              upgrade: "A quick “Thanks so much!” always leaves a great impression.",
            },
          ],
        },
      ],
    },
  ];

  /* ========================================================================
     JOB INTERVIEW SOLO RECORDER & STAR COACH PROMPTS (Option 3)
     ======================================================================== */
  const INTERVIEW_DRILLS = [
    {
      id: "drill-tell-me-about-yourself",
      level: "b1",
      levelBadge: "A2–B1",
      category: { es: "Apertura Clásica", en: "Classic Opener" },
      question: "Tell me a little about yourself and what brings you here today.",
      questionEs: "Cuéntame un poco sobre ti y qué te trae hoy aquí.",
      recommendedSeconds: 60,
      checklist: [
        { tag: "Present", es: "Tu rol o enfoque actual en 1 frase", en: "Your current role or focus in 1 sentence" },
        { tag: "Past", es: "1 logro pasado con resultado concreto", en: "1 past highlight with a concrete result" },
        { tag: "Future", es: "Por qué te entusiasma ESTE puesto", en: "Why you're excited about THIS role" },
      ],
      powerPhrases: [
        "Currently, I'm focused on…",
        "One highlight from my recent work is…",
        "What excites me about this opportunity is…",
      ],
      modelAnswer:
        "Currently, I work as a bilingual support coordinator where I help customers solve technical issues smoothly. Over the past year, I created a quick-start guide that reduced repeat tickets by 20 percent. Now I'm excited to bring that problem-solving mindset to a growing international team like yours.",
    },
    {
      id: "drill-star-challenge",
      level: "b2",
      levelBadge: "B1–B2",
      category: { es: "Método STAR", en: "STAR Behavioral" },
      question: "Tell me about a time you faced a difficult problem at work or school and how you solved it.",
      questionEs: "Cuéntame de una vez que enfrentaste un problema difícil en el trabajo o escuela y cómo lo resolviste.",
      recommendedSeconds: 90,
      checklist: [
        { tag: "S", es: "Situation: Contexto breve (1–2 frases)", en: "Situation: Brief context (1–2 sentences)" },
        { tag: "T", es: "Task: Tu responsabilidad específica", en: "Task: Your specific responsibility" },
        { tag: "A", es: "Action: 2 pasos concretos que TÚ tomaste", en: "Action: 2 concrete steps YOU took" },
        { tag: "R", es: "Result: Resultado medible + aprendizaje", en: "Result: Measurable result + takeaway" },
      ],
      powerPhrases: [
        "Last year, our team ran into an unexpected challenge when…",
        "My responsibility was to…",
        "First, I… and then I…",
        "As a result, we…",
      ],
      modelAnswer:
        "Last year, our team had a major client presentation moved up by three days while our lead designer was out sick. My responsibility was to keep the project on track and deliver a clear deck on time. First, I audited the slides to focus only on the client's top three goals, and then I coordinated a quick review with sales so every number was accurate. As a result, we presented on schedule, won the contract, and adopted that streamlined template for future pitches.",
    },
    {
      id: "drill-greatest-strength",
      level: "a2",
      levelBadge: "A2–B1",
      category: { es: "Fortalezas", en: "Strengths" },
      question: "What would you say is your greatest strength, and can you give an example?",
      questionEs: "¿Cuál dirías que es tu mayor fortaleza y puedes dar un ejemplo?",
      recommendedSeconds: 60,
      checklist: [
        { tag: "Claim", es: "Nombra 1 fortaleza relevante al puesto", en: "Name 1 job-relevant strength" },
        { tag: "Proof", es: "Da un mini-ejemplo real (no solo adjetivos)", en: "Give a real mini-example (not just adjectives)" },
        { tag: "Impact", es: "Explica cómo beneficia al equipo", en: "Show how it helps the team" },
      ],
      powerPhrases: [
        "I'd say my biggest strength is staying calm and organized under pressure.",
        "For example, recently I…",
        "That helps my team stay focused even on busy days.",
      ],
      modelAnswer:
        "I'd say my greatest strength is translating complex details into clear, calm communication. For example, last month a customer was frustrated about a delayed order, so I walked them through the exact timeline step by step and followed up the next morning. They ended up leaving a five-star review, and that calm clarity is something I bring to my team every day.",
    },
    {
      id: "drill-mistake-learned",
      level: "b2",
      levelBadge: "B2–C1",
      category: { es: "Autoconocimiento", en: "Self-Awareness" },
      question: "Tell me about a mistake you made and what you learned from it.",
      questionEs: "Cuéntame sobre un error que cometiste y qué aprendiste de él.",
      recommendedSeconds: 75,
      checklist: [
        { tag: "Own It", es: "Asume responsabilidad sin culpar a otros", en: "Own the mistake without blaming others" },
        { tag: "Fix", es: "Explica cómo lo corregiste rápido", en: "Explain how you fixed it quickly" },
        { tag: "System", es: "Describe el hábito/sistema que creaste", en: "Share the system you built so it won't recur" },
      ],
      powerPhrases: [
        "Early in my role, I underestimated how long…",
        "As soon as I noticed, I flagged it immediately and…",
        "Since then, I always build in a buffer and double-check…",
      ],
      modelAnswer:
        "Early in my previous role, I sent a weekly summary email with an outdated metric because I hadn't refreshed the dashboard first. As soon as I spotted the error ten minutes later, I owned it, sent a brief corrected update, and apologized for the confusion. Since then, I created a two-minute pre-send checklist, and I haven't had a reporting mistake since.",
    },
    {
      id: "drill-why-hire-you",
      level: "b2",
      levelBadge: "B1–B2",
      category: { es: "Propuesta de Valor", en: "Value Pitch" },
      question: "Why should we hire you over other qualified candidates?",
      questionEs: "¿Por qué deberíamos contratarte a ti sobre otros candidatos calificados?",
      recommendedSeconds: 60,
      checklist: [
        { tag: "Match", es: "Conecta 2 habilidades clave con el puesto", en: "Match 2 core skills to the role" },
        { tag: "Edge", es: "Menciona tu diferenciador (ej. bilingüe / iniciativa)", en: "Highlight your unique edge (e.g. bilingual / ownership)" },
        { tag: "Ready", es: "Muestra entusiasmo por aportar desde el día 1", en: "Show readiness to contribute from day 1" },
      ],
      powerPhrases: [
        "What sets me apart is the combination of…",
        "Beyond the technical requirements, I bring…",
        "I'm ready to hit the ground running and…",
      ],
      modelAnswer:
        "What sets me apart is combining hands-on operational experience with strong bilingual communication. I don't just wait for instructions—I look for ways to make workflows smoother for both teammates and clients. With my background in fast-paced environments, I'm ready to hit the ground running and start adding value in the first month.",
    },
    {
      id: "drill-salary-expectations",
      level: "c1",
      levelBadge: "C1–C2",
      category: { es: "Negociación", en: "Negotiation" },
      question: "What are your salary expectations for this position?",
      questionEs: "¿Cuáles son tus expectativas salariales para este puesto?",
      recommendedSeconds: 45,
      checklist: [
        { tag: "Anchor", es: "Muestra interés en el puesto primero", en: "Express interest in the role first" },
        { tag: "Range", es: "Da un rango basado en mercado (o pide su banda)", en: "Give a market-backed range (or ask their band)" },
        { tag: "Flexible", es: "Menciona apertura al paquete completo", en: "Stay open to total compensation" },
      ],
      powerPhrases: [
        "I'm really excited about the scope of this role.",
        "Based on my experience and market research, I'm targeting a range of…",
        "Of course, I'm open to discussing the full compensation package.",
      ],
      modelAnswer:
        "I'm really excited about the scope of this role and the team. Based on my experience and current market benchmarks for similar positions, I'm targeting a base range between 75 and 82 thousand dollars. That said, I'm definitely open to discussing the total compensation package, including benefits and growth opportunities.",
    },
  ];

  window.LINGUAVELA_ROLEPLAY_DATA = {
    categories: CATEGORIES,
    scenarios: SCENARIOS,
    interviewDrills: INTERVIEW_DRILLS,
  };
})();
