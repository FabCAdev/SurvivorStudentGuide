const RESTAURANTES = [
  {
    id: 1,
    nombre: "Cafetería Comunicación",
    tipo: "corrida",
    emoji: "🍽️",
    precio: "$",
    rango: "Desde $30",
    distancia: "Dentro del campus",
    horario: "Lun–Vie 7:30–17:00",
    descripcion: "La cafetería clásica dentro del edificio de comunicación. Desayunos, comida corrida y antojitos todo el día.",
    imagen: "img/01_cafeteria_comunicacion.jpg" // <-- Nueva propiedad
  },
  {
    id: 2,
    nombre: "Café de las Tardes",
    tipo: "cafe",
    emoji: "☕",
    precio: "$$",
    rango: "$40–$90",
    distancia: "Dentro del campus",
    horario: "Lun–Vie 8:00–18:00",
    descripcion: "Cafetería acogedora con ambiente tranquilo. Ideal para estudiar entre clases con un buen café.",
    imagen: "img/02_cafe_de_las_tardes.jpg"
  },
  {
    id: 3,
    nombre: "Quesadillas al Coño",
    tipo: "tacos",
    emoji: "🫓",
    precio: "$",
    rango: "Desde $25",
    distancia: "Dentro del campus",
    horario: "Lun–Vie 8:00–15:00",
    descripcion: "Las quesadillas más populares del campus. Rellenos variados, tortilla hecha al momento. Fila garantizada a mediodía.",
    imagen: "img/03_quesadillas_al_cono.jpg"
  },
  {
    id: 4,
    nombre: "Leaf & Brew",
    tipo: "cafe",
    emoji: "🍵",
    precio: "$$",
    rango: "$50–$110",
    distancia: "Cerca del campus",
    horario: "Lun–Sáb 7:00–20:00",
    descripcion: "Café artesanal con especialidad en tés y bebidas de temporada. Buena vibra para trabajar en equipo.",
    imagen: "img/04_leaf_and_brew.jpg"
  },
  {
    id: 5,
    nombre: "Cafetería Centenario",
    tipo: "corrida",
    emoji: "🍱",
    precio: "$",
    rango: "$35–$70",
    distancia: "Dentro del campus",
    horario: "Lun–Vie 7:00–16:00",
    descripcion: "Desayunos completos y comida corrida con el menú del día. Opciones económicas para no quebrarte en la semana.",
    imagen: "img/05_cafeteria_centenario.jpg"
  },
  {
    id: 6,
    nombre: "Punta del Cielo",
    tipo: "cafe",
    emoji: "☕",
    precio: "$$",
    rango: "$55–$120",
    distancia: "Dentro del campus",
    horario: "Lun–Vie 7:30–19:00 · Sáb 8:00–14:00",
    descripcion: "Cadena de café de especialidad dentro del campus. Lattes, americanos y frappés. El lugar para la reunión de equipo.",
    imagen: "img/06_punta_del_cielo.jpg"
  },
  {
    id: 7,
    nombre: "Fraternos Pizzería",
    tipo: "pizza",
    emoji: "🍕",
    precio: "$$",
    rango: "$60–$130",
    distancia: "Dentro del campus",
    horario: "Lun–Vie 10:00–18:00",
    descripcion: "Pizza por rebanada o entera dentro del campus. Con menú en pizarrón. La rebanada con todo es la favorita.",
    imagen: "img/07_fraternos_pizzeria.jpg"
  },
  {
    id: 8,
    nombre: "Tienda OXXO",
    tipo: "tortas",
    emoji: "🏪",
    precio: "$",
    rango: "Desde $20",
    distancia: "A pie del campus",
    horario: "Lun–Dom 6:00–23:00",
    descripcion: "El clásico de emergencia. Sandwiches, snacks, café Andatti y lo que necesites a cualquier hora.",
    imagen: "img/08_oxxo.jpg"
  },
  {
    id: 9,
    nombre: "El Rincón de la Booba",
    tipo: "corrida",
    emoji: "🥘",
    precio: "$$",
    rango: "$45–$90",
    distancia: "A pie del campus",
    horario: "Lun–Vie 9:00–17:00",
    descripcion: "Antojitos y comida corrida casera con sazón de hogar muy cerca de la entrada principal.",
    imagen: "img/09_rincon_de_la_booba.jpg"
  }
];

// Reseñas iniciales de ejemplo
const RESENAS_INICIALES = [
  { nombre: "Fabricio C.", lugar: "Punta del Cielo", estrellas: 5, comentario: "El mejor café del campus sin duda. El americano doble me salva en los días de parcial de 7am.", fecha: "hace 2 días" },
  { nombre: "Victor D.", lugar: "Quesadillas al Coño", estrellas: 5, comentario: "La quesadilla de rajas con queso es VIDA. Hay que llegar antes del mediodía o se acaban.", fecha: "hace 3 días" },
  { nombre: "Jonathan B.", lugar: "El Rincón de la Booba", estrellas: 4, comentario: "Por $50 sales lleno. La fila vale la pena, no te espantes si hay mucha gente.", fecha: "hace 4 días" },
  { nombre: "Arturo R.", lugar: "Leaf & Brew", estrellas: 4, comentario: "El matcha latte está muy bueno. Ambiente tranquilo para trabajar en el proyecto final.", fecha: "hace 5 días" },
  { nombre: "Fabricio C.", lugar: "Fraternos Pizzería", estrellas: 4, comentario: "La rebanada de pizza a $30 salva cualquier tarde larga de laboratorio.", fecha: "hace 1 semana" },
];
