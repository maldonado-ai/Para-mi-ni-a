// =====================================================================
//  CONTENIDO DE LA PÁGINA — aquí cambias todo lo que quieras, sin tocar el resto
//  Respeta las comillas "" y las comas. Guarda el archivo y espera 1-2 minutos.
// =====================================================================

// ---- Datos básicos ----
var NOMBRE = "Katherine";
var DESDE = new Date(2025, 10, 21, 12, 0, 0); // año, mes (0=enero), día, hora, min
var DE = "Alexander";
var CARTA = "Mi amor, Katherine:\n\nDesde aquel 21 de noviembre de 2025, mi lugar favorito en el mundo es a tu lado. Gracias por tu risa, por tu paciencia y por hacerme sentir en casa hasta en los días más pesados.\n\nQuiero que sepas que cada momento contigo vale la pena, y que me encanta lo que estamos construyendo poquito a poco, juntos.\n\nHice esta página con mucho cariño, para que cada vez que la abras te acuerdes de lo mucho que te quiero.\n\nTe amo hoy, mañana y todos los días que vengan.\n\nCon todo mi amor,\n" + DE;

// ---- Canción (sube el mp3 a la carpeta "musica" y pon aquí su nombre) ----
var CANCION = {archivo: "musica/cancion.mp3", titulo: "Contigo", artista: "Lucho RK"};

// ---- Las 6 rosas del planeta: una cualidad por rosa (déjalas en 6) ----
var CUALIDADES = ["Tu sonrisa","Tu paciencia","Tu ternura","Tu forma de hacerme reír","Tu valentía","Tu cariño"];

// ---- Recuerdos (Polaroids). Para AGREGAR uno: sube la foto a la carpeta "fotos" y copia una línea.
//  src = foto · pos = qué parte de la foto se ve ("50% 40%") · titulo = escrito abajo
//  frase y fecha = lo que se ve al voltearla
var RECUERDOS = [
  {src:"fotos/1.jpg", pos:"35% 40%", titulo:"Una noche de cine", frase:"Una foto que ni sabía que existía… y hoy es uno de mis tesoros.", fecha:""},
  {src:"fotos/2.jpg", pos:"60% 40%", titulo:"Mi cumpleaños", frase:"Celebrarlo contigo fue el mejor regalo que pude recibir.", fecha:""},
  {src:"fotos/3.jpg", pos:"50% 35%", titulo:"Nuestra primera feria", frase:"Entre risas y caritas tontas, descubrí lo bien que me haces.", fecha:""},
  {src:"fotos/4.jpg", pos:"40% 40%", titulo:"Nuestro primer concierto", frase:"Brillos, música y tú a mi lado. Una noche solo nuestra.", fecha:""},
  {src:"fotos/5.jpg", pos:"50% 55%", titulo:"Solo nosotros", frase:"Mientras el cielo se apagaba, yo ya había encontrado mi lugar favorito: junto a ti.", fecha:""},
  {src:"fotos/6.jpg", pos:"50% 58%", titulo:"Nuestro primer año", frase:"Un año juntos y mil motivos más para elegirte cada día.", fecha:""}
];
