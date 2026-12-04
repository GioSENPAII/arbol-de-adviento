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
            title: "¡Comienza la cuenta regresiva! ✨",
            message: "Hoy 5 de diciembre encendemos la primera luz de nuestro Árbol de Adviento.\n\nDurante los próximos 20 días encontrarás aquí pequeños detalles, recuerdos, canciones y sorpresas preparadas especialmente para ti. ¡Que comience la magia!",
            image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=800&q=80",
            link: "https://open.spotify.com/playlist/37i9dQZF1DX0Yxoavh5qJV",
            linkText: "Escuchar Playlist Navideña"
        },
        6: {
            title: "Tarde de Chocolate Caliente ☕",
            message: "Este día es oficial: tienes un vale válido por una taza gigante de chocolate caliente (con malvaviscos incluidos) en nuestra cafetería favorita o preparado en casa.",
            image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80",
            link: "",
            linkText: ""
        },
        7: {
            title: "Una canción que me recuerda a ti 🎶",
            message: "Hay melodías que instantáneamente traen buenos recuerdos. Dale play a esta canción y piensa en todo lo bonito que hemos compartido este año.",
            image: "",
            link: "https://www.youtube.com/watch?v=aAkMkVFwAoo",
            linkText: "Escuchar en YouTube"
        },
        8: {
            title: "Noche de Película Navideña 🎬",
            message: "Tú eliges la película navideña de hoy (sí, incluso si es un clásico que ya vimos mil veces). Yo me encargo de las palomitas y las cobijas.",
            image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80",
            link: "",
            linkText: ""
        },
        9: {
            title: "Pequeño recordatorio de gratitud 🌟",
            message: "En medio del ruido y las prisas de diciembre, quiero detenerme un segundo para decirte gracias por estar en mi vida y hacer cada día más ligero.",
            image: "",
            link: "",
            linkText: ""
        },
        10: {
            title: "Paseo bajo las luces de la ciudad 🎄",
            message: "Hoy toca salir a caminar sin prisa para ver las luces y decoraciones navideñas de la ciudad. ¡Abrígate bien!",
            image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80",
            link: "",
            linkText: ""
        },
        11: {
            title: "Antojo dulce del día 🍪",
            message: "Vale canjeable por galletas recién horneadas, churros o tu postre favorito de temporada. ¡Sin excusas!",
            image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=800&q=80",
            link: "",
            linkText: ""
        },
        12: {
            title: "¡Ya llegamos a la mitad del árbol! ❄️",
            message: "12 de diciembre: ya hemos abierto la mitad de las esferas. Lo mejor de esta temporada apenas está por venir.",
            image: "",
            link: "",
            linkText: ""
        },
        13: {
            title: "Un deseo para el próximo año 🌠",
            message: "Tómate un minuto hoy para escribir o pensar en 3 cosas que te haría muy feliz cumplir en 2027. ¡Yo te apoyaré en cada una!",
            image: "",
            link: "",
            linkText: ""
        },
        14: {
            title: "Vale por un masaje relajante 💆‍♂️",
            message: "Diciembre puede ser agotador. Este cupón te da derecho a 20 minutos de descanso total y cero preocupaciones.",
            image: "",
            link: "",
            linkText: ""
        },
        15: {
            title: "Espíritu de Navidad en el aire 🦌",
            message: "Faltan solo 10 días para Navidad. Que la paz, la alegría y las risas nunca falten en tu mesa.",
            image: "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=800&q=80",
            link: "",
            linkText: ""
        },
        16: {
            title: "¡Comienzan las Posadas! 🕯️",
            message: "Hoy inician las tradicionales posadas. Que nunca nos falte ponche calientito, buena compañía y motivos para celebrar.",
            image: "",
            link: "",
            linkText: ""
        },
        17: {
            title: "Recuerdo favorito del 2026 📸",
            message: "Si tuvieras que elegir una sola foto o momento de este año para enmarcarlo, ¿cuál sería? Hoy brindamos por esos momentos.",
            image: "",
            link: "",
            linkText: ""
        },
        18: {
            title: "Desayuno especial en cama 🥞",
            message: "Cupón válido para despertar sin alarma y disfrutar un desayuno preparado con mucho cariño.",
            image: "",
            link: "",
            linkText: ""
        },
        19: {
            title: "Un libro o historia para el invierno 📖",
            message: "No hay nada como el frío de diciembre acompañado de una buena historia. Hoy te comparto una lectura especial.",
            image: "",
            link: "",
            linkText: ""
        },
        20: {
            title: "Cena sorpresa de pre-Navidad 🍝",
            message: "Tú no cocinas hoy. Prepara tu mejor sonrisa porque tenemos una cita especial.",
            image: "",
            link: "",
            linkText: ""
        },
        21: {
            title: "Solsticio de Invierno ❄️",
            message: "Hoy es la noche más larga del año, y a partir de mañana regresa poco a poco la luz. ¡Feliz inicio de invierno!",
            image: "",
            link: "",
            linkText: ""
        },
        22: {
            title: "Casi listos para Nochebuena 🎁",
            message: "Solo dos días más. Recuerda que el mejor regalo debajo del árbol siempre será el tiempo que compartimos juntos.",
            image: "",
            link: "",
            linkText: ""
        },
        23: {
            title: "La víspera de la víspera 🌟",
            message: "Todo está casi listo. Respira profundo, disfruta el aroma a pino y canela, y prepárate para mañana.",
            image: "",
            link: "",
            linkText: ""
        },
        24: {
            title: "¡Feliz Nochebuena y Feliz Navidad! 🎄❤️",
            message: "Llegamos al último día de nuestro Árbol de Adviento 2026.\n\nDeseo de todo corazón que esta noche esté llena de abrazos sinceros, magia, paz y mucha felicidad. ¡Gracias por compartir este camino conmigo!",
            image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80",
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
