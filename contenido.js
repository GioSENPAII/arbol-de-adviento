/* ==========================================================================
   CONTENIDO DEL ÁRBOL DE ADVIENTO
   Edita este archivo para cambiar lo que aparece en cada esfera (días 4 al 24). Cada esfera se abre a las 9:00 PM de su día.
   - title:    título de la sorpresa
   - message:  mensaje (usa 
 para saltos de línea)
   - image:    URL de imagen/GIF, o una imagen subida al repo: "imagenes/dia5.jpg"
   - link:     enlace opcional (Spotify, YouTube, etc.)
   - linkText: texto del botón del enlace
   ========================================================================== */
const DEFAULT_CONTENT = {
    meta: {
        title: "Árbol de Adviento 2026",
        subtitle: "Para ti, mi amor ❤️ Cada noche a las 9:00 PM se encenderá una nueva esfera con una sorpresa pensada solo para ti. 21 noches, 21 detalles y todo mi cariño hasta Navidad. 🎄"
    },
    days: {
        4: {
            title: "¡Vale por una comida o bebida! 🍔🥤",
            message: "Lo que se te antoje de Rappi, invita tu novio.\n\nElige lo que quieras, dime qué es y yo lo pido ❤️\nVálido esta Navidad y cuando quieras.",
            image: "imagenes/dia4.jpg",
            link: "",
            linkText: ""
        },
        5: {
            title: "Una canción para ti 💙",
            message: "",
            image: "imagenes/dia5.jpg",
            link: "",
            linkText: ""
        },
        6: {
            title: "Para esta nocheeee… ¡un collageeeeeee! 📸🎄",
            message: "Nuestros momentos favoritos, colgados en nuestro propio arbolito. ❤️",
            image: "imagenes/dia6.jpg",
            link: "",
            linkText: ""
        },
        7: {
            title: "¡Todos a bordo del Expreso Polar! 🚂✨",
            message: "Este boleto es tuyo: vale por una noche de película para ver juntos El Expreso Polar en línea.\n\nPuedes canjearlo cuando tú quieras, solo dime \"¡Todos a bordo!\". Tú prepara tu chocolate caliente y tus palomitas, y nos vemos en la función. 🎬☕❤️",
            image: "imagenes/dia7.jpg",
            link: "",
            linkText: ""
        },
        8: {
            title: "Flores para ti 💐",
            message: "Un ramo que nunca se marchita, igual que lo que siento por ti. ❤️",
            image: "",
            special: "flores",
            link: "",
            linkText: ""
        },
        9: {
            title: "Para este día te envío… ¡un elfo twerkeando! 🧝🍑",
            message: "Para que te rías un ratito. 😂❤️",
            image: "imagenes/dia9.gif",
            link: "",
            linkText: ""
        },
        10: {
            title: "Una tarjeta para raspar 🎁",
            message: "Raspa la tarjeta con tu dedo para descubrir tu sorpresa. 👆✨",
            image: "",
            special: "raspa",
            scratch: {
                emoji: "🧺",
                title: "Vale por un picnic",
                text: "Lo organizamos juntos: elegimos el día y el lugar, y armamos la canasta entre los dos. ❤️",
                note: "Válido cuando tú quieras"
            },
            link: "",
            linkText: ""
        },
        11: {
            title: "Una mariposa con un mensaje 🦋",
            message: "",
            image: "",
            special: "mariposa",
            butterfly: {
                lines: ["FELIZ CASI NAVIDAD", "BRENDIS"]
            },
            link: "",
            linkText: ""
        },
        12: {
            title: "¡Un cupón para ti! 🎨",
            message: "Toca el botón para reclamarlo y ponemos fecha juntos. ❤️",
            image: "",
            special: "cupon",
            coupon: {
                kicker: "Cupón especial",
                titleHTML: "Vale por un día de <em>pintura y dibujo</em>",
                text: "Una tarde para crear juntos, con muchos colores… y comidita rica para recargar energía. 🍕🍪",
                items: ["🎨 Pinturas", "✏️ Dibujo", "🍕 Comidita", "🥤 Snacks", "❤️ Tú y yo"],
                emojis: ["🎨", "🖌️", "🍕"],
                note: "Válido cuando tú quieras",
                button: "¡Lo quiero canjear! 🎨",
                doneText: "¡Reclamado! 💌",
                stamp: "¡APROBADO! ❤️"
            },
            link: "",
            linkText: ""
        },
        13: {
            title: "Una bola de nieve con nosotros adentro ❄️",
            message: "Para que siempre tengas un pedacito de invierno con nosotros dos. Cada vez que la agites, acuérdate de que te quiero muchísimo. ❤️",
            image: "",
            special: "bola",
            globe: {
                image: "imagenes/dia13.png",
                plaque: "Tú y yo · Navidad 2026",
                hint: "Toca la esfera o agita tu celular ❄️"
            },
            link: "",
            linkText: ""
        },
        14: {
            title: "5 cosas que has cambiado en mí 💌",
            message: "¿Creíste que no había visto el TikTok? ¡Pues no!! Déjame decirte aquello que has cambiado en mí, en mi vida:\n\n1️⃣ Eres mi salvavidas número uno. Cuando estoy en aprietos o me siento triste, sé que tú estarás ahí para mí, no solo en los buenos momentos.\n\n2️⃣ Me motivas a ser la mejor versión de mí mismo. No digas \"amor\", con todo aquello que haces día con día de verdad me inspiras como no tienes idea: eres trabajadora, inteligente, además haces ejercicio y no digas un chingo de cosas más.\n\n3️⃣ Eres mi testigo en la vida. Aunque esta razón sea corta, de verdad me alegra que existas para estar a mi lado; basta con eso para sentirme feliz y tranquilo.\n\n4️⃣ Ya salgo un poco más de la casa y me tengo que poner creativo jajaja. Y no es algo malo: haces que mi cerebro carbure de otras maneras que no hacía antes. Aprendo contigo.\n\n5️⃣ Definitivamente, aprender a estar en una relación. Te agradezco por cada enseñanza, momento y dificultad que me ha hecho evolucionar como pareja. Por siempre estaré agradecido contigo, amor.\n\nTE AMOOOOO ❤️",
            image: "",
            link: "",
            linkText: ""
        },
        15: {
            title: "Timoteo tiene algo que decirte 🐶🎅",
            message: "",
            image: "",
            special: "perrito",
            dog: {
                name: "Timoteo",
                text: "¡Feliz Navidad!",
                hint: "Toca a Timoteo 🐶",
                barks: ["¡Guau guau! 🐾", "¡Feliz Navidad! 🎄", "¡Te quiero! ❤️"]
            },
            link: "",
            linkText: ""
        },
        16: {
            title: "Un reporte urgente del Polo Norte 🎅📜",
            message: "",
            image: "",
            special: "reporte",
            report: {
                org: "Polo Norte · Oficina de Santa",
                title: "Lista de Niños Buenos 2026",
                intro: "¿Pero qué tenemos por aquí?…",
                name: "Brendis",
                items: ["Súper inteligente", "Bonita", "Amable", "Nunca deja de esforzarse"],
                barsTitle: "Análisis de Santa",
                bars: [
                    { label: "💪 Esfuerzo" },
                    { label: "🌱 Resiliencia", over: true }
                ],
                overText: "¡Fuera de escala! 📈",
                stampHTML: "Verificado por Santa<br>Sin ninguna equivocación",
                gift: "Brendis, prepárate para Navidad… ¡se viene un regalo muy padre!",
                sign: "— Santa Claus 🎅"
            },
            link: "",
            linkText: ""
        },
        17: {
            title: "Un rompecabezas de nosotros 🧩🎄",
            message: "",
            image: "",
            special: "rompecabezas",
            puzzle: {
                image: "imagenes/dia17.jpg",
                cols: 3,
                rows: 4,
                ratio: "3 / 4",
                hint: "Toca dos piezas para cambiarlas de lugar (o arrástralas) 🧩",
                winTitle: "¡Lo armaste! 🎉",
                winText: "Así de bonito encajamos tú y yo: pieza por pieza, siempre juntos. ❤️"
            },
            link: "",
            linkText: ""
        },
        18: {
            title: "Un frasco lleno de razones 🫙💖",
            message: "",
            image: "",
            special: "frasco",
            jar: {
                label: "Razones por las que te amo",
                hint: "Toca el frasco para sacar un papelito 🫙",
                finalText: "TE AMOOOO",
                reasons: [
                    { word: "Inteligente 🧠", text: "Porque eres inteligentísima: me encanta cómo piensas, cómo resuelves todo y lo mucho que aprendo cada vez que platicamos." },
                    { word: "Leal 🤝", text: "Porque eres leal: sé que contigo siempre tengo a alguien de mi lado, en las buenas y en las malas, pase lo que pase." },
                    { word: "Resiliente 🌱", text: "Porque eres resiliente: aunque la vida se ponga difícil, siempre encuentras la forma de levantarte más fuerte. Eso me inspira muchísimo." },
                    { word: "Amable 🌷", text: "Porque eres amable: tratas a todos con un corazón enorme, y el mundo se siente más bonito contigo en él." },
                    { word: "Atenta 💌", text: "Porque eres atenta: te fijas en los detallitos, te acuerdas de lo que me importa y me haces sentir muy querido." },
                    { word: "Guapa 😍", text: "Porque eres guapísima: cada vez que te veo sonreír se me olvida todo lo demás." },
                    { word: "Tu mejor versión ✨", text: "Porque siempre buscas ser tu mejor versión: nunca te conformas, creces todos los días y es imposible no admirarte." },
                    { word: "Empática 💞", text: "Porque eres empática: sabes ponerte en el lugar de los demás y entender lo que sienten, incluso cuando no lo dicen." }
                ]
            },
            link: "",
            linkText: ""
        },
        19: {
            title: "Una galleta de la fortuna navideña 🥠🎄",
            message: "",
            image: "",
            special: "galleta",
            cookie: {
                kicker: "Tu fortuna navideña",
                text: "Feliz Navidad, Brendis. No importa si nos vemos en foto, en dibujo animado o en versión muñecos, mi lugar favorito siempre va a ser a tu lado. Gracias por hacer que cada día se sienta más cálido, por tus risas y por compartir esta época conmigo. Que estas fiestas te traigan tanta paz y felicidad como tú me das a mí. Te amo. ❤️",
                hint: "Toca la galleta para romperla 🥠",
                hints: ["¡Otra vez! 💪", "¡Un poquito más! 🥠"]
            },
            link: "",
            linkText: ""
        },
        20: {
            title: "Un botón muy misterioso 🔴👀",
            message: "",
            image: "",
            special: "boton",
            button: {
                goal: 100,
                link: "https://vt.tiktok.com/ZSGGHcP4U/",
                start: "¡Presiona el botón 100 veces!",
                hint: "Hay una sorpresa esperándote al llegar a 100 👀",
                end: "¡Lo lograste! 🎉",
                endHint: "Abriendo tu sorpresa…",
                goText: "Abrir mi sorpresa 🎁"
            },
            link: "",
            linkText: ""
        },
        21: {
            title: "El cielo de hace un año 🌌✨",
            message: "",
            image: "",
            special: "constelacion",
            sky: {
                replayText: "↻ Ver otra vez",
                steps: [
                    {"action": "intro", "kicker": "Hace un año…", "title": "El cielo de aquella noche", "text": "La noche en que te dije lo que sentía, dos constelaciones eran las protagonistas del cielo. Toca \"Siguiente\" para descubrirlas. 🌌", "button": "Mostrar el cielo ✨"},
                    {"action": "pegaso", "kicker": "Constelación 1", "title": "Pegaso, el caballo alado 🐴✨", "text": "Su forma más famosa es el \"Gran Cuadrado de Pegaso\": cuatro estrellas que forman un cuadro casi perfecto y que en diciembre brillan altas en el cielo de la noche."},
                    {"action": "andromeda", "kicker": "Constelación 2", "title": "Andrómeda, la princesa 👑", "text": "En el mito griego, Andrómeda era una princesa encadenada a una roca frente al mar, hasta que llegó Perseo a salvarla; en muchas versiones, volando sobre Pegaso. Por eso en el cielo siempre aparecen juntas."},
                    {"action": "alpheratz", "kicker": "El dato más bonito 💛", "title": "Comparten una estrella", "text": "La estrella que ves brillando en dorado se llama Alpheratz. Es al mismo tiempo la esquina del cuadrado de Pegaso y la cabeza de Andrómeda: durante siglos los astrónomos la contaron en las dos constelaciones. Literalmente, Pegaso y Andrómeda están unidas por un mismo punto de luz."},
                    {"action": "galaxia", "kicker": "Y hay más…", "title": "La galaxia de Andrómeda 🌀", "text": "Dentro de Andrómeda hay una galaxia entera, lo más lejano que se puede ver a simple vista: su luz viaja 2.5 millones de años para llegar a tus ojos. Y lo más increíble: se está acercando a nuestra galaxia, y algún día las dos se van a fundir en una sola."},
                    {"action": "final", "kicker": "Para ti", "title": "", "text": "Como Pegaso y Andrómeda, tú y yo compartimos una estrella. Hace un año el cielo fue testigo de lo que siento por ti, y desde entonces mi universo y el tuyo se volvieron uno solo. Te amo, Brendis. 💫❤️"}
                ]
            },
            link: "",
            linkText: ""
        },
        22: {
            title: "Una aurora boreal para ti 🌌💚",
            message: "",
            image: "",
            special: "aurora",
            aurora: {
                hint: "Toca el cielo para que la aurora baile ✨ · toca el texto para avanzar",
                lines: [
                    "Las auroras boreales aparecen cuando partículas que vienen del Sol chocan con el cielo de la Tierra y lo hacen brillar. Es literalmente el Sol y la Tierra encontrándose. ☀️🌍",
                    "En Finlandia les dicen \"revontulet\", que significa \"fuegos del zorro\": cuentan que un zorro mágico corre por la nieve y, con su cola, lanza chispas que se quedan bailando en el cielo. 🦊✨",
                    "Todavía no he visto una de verdad… y la verdad no quiero verla con nadie más. Algún día quiero que estemos los dos bajo una aurora, abrazados y con frío. 💚",
                    "Mientras llega ese día, aquí te dejo la nuestra. Ya casi es Navidad, mi amor. Te amo, Brendis. 💚💜"
                ]
            },
            link: "",
            linkText: ""
        },
        23: {
            title: "Nuestro 2026 Wrapped 🎧✨",
            message: "",
            image: "",
            special: "wrapped",
            wrapped: {
                introKicker: "Brendis, esto es…",
                introTitle: "Nuestro 2026 Wrapped",
                introText: "Lo mejor de mi año, resumido en unas cuantas pantallas. Toca para avanzar 👉",
                daysKicker: "Llevamos de novios",
                since: "2025-11-17",
                daysText: "Desde el 17 de noviembre de 2025: más de un año juntos… y cada uno de esos días ha valido la pena. ❤️",
                song: "Coming Up Roses",
                artist: "Harry Styles",
                songText: "Cada vez que suena, pienso en ti. 🌹",
                place: "Sky Garden",
                placeCity: "Londres 🇬🇧",
                placeText: "Un jardín en el cielo… así se siente estar contigo: como andar en las nubes. ☁️🌿",
                loveErr: "ERROR: número demasiado grande 😅",
                minText: "O sea… todos los minutos del año. 🫠",
                pers: "La Imparable 💪✨",
                persText: "Inteligente, resiliente y siempre buscando ser su mejor versión. Este año no hubo quién te detuviera.",
                topKicker: "Top 1 persona de mi año",
                name: "Brendis",
                topText: "Gracias por hacer de 2026 mi mejor año. Mañana es Nochebuena… 🎄 Te amo. ❤️"
            },
            link: "",
            linkText: ""
        },
        24: {
            title: "¡Feliz Navidad, mi amor! 🎄❤️",
            message: "",
            image: "",
            special: "regalo",
            gift: {
                hint: "Toca el regalo 🎀",
                kicker: "Nochebuena · 24 de diciembre",
                title: "Feliz Navidad, Brendis",
                text: "21 noches, 21 esferas… y todas querían decirte lo mismo: que eres lo más bonito que me ha pasado.\n\nGracias por este año, por tus risas, por tu paciencia y por dejarme quererte todos los días. No sé qué traiga 2027, pero sé que lo quiero vivir contigo.\n\nEsta es la última esfera del árbol, pero no el último detalle: lo mejor todavía está por venir.",
                sign: "Te amo con todo mi corazón ❤️",
                gift: "",
                rain: [
                    "Te amo ❤️", "Eres mi lugar favorito", "Mi persona favorita ✨", "Gracias por existir",
                    "Contigo todo es mejor", "La Imparable 💪", "Coming up roses 🌹", "Mi jardín en el cielo ☁️",
                    "Feliz Navidad, Brendis 🎄", "Mi mejor año", "Siempre tú", "Eres mi hogar 🏡",
                    "Tú y yo 💫", "Mi Andrómeda ⭐", "Te elegiría mil veces", "Lo mejor está por venir"
                ]
            },
            link: "",
            linkText: ""
        }
    }
};

/* ==========================================================================
   MÚSICA DE FONDO
   Canciones que suenan en orden (en bucle). Puedes subir tus propios .mp3
   a la carpeta musica/ y ponerlos aquí, o dejar la lista vacía [] para quitarla.
   ========================================================================== */
const MUSICA = [
    "musica/jingle-bells.mp3",
    "musica/we-wish-you.mp3",
    "musica/silent-night.mp3"
];
