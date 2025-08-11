// Conjunto de símbolos
const simbolos = ["♑", "♒", "♓", "♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐"];

// Conjunto de nombres
const nombres = ["Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"];

// Conjunto de meses
const meses = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const predicciones = [
  "Este mes descubrirás una nueva oportunidad que te motivará a dar un gran paso.",
  "Un encuentro inesperado traerá alegría y buenas noticias a tu vida.",
  "La paciencia será tu mejor aliada para alcanzar un objetivo importante.",
  "Un pequeño cambio en tu rutina te abrirá grandes posibilidades.",
  "Recibirás palabras de apoyo que reforzarán tu confianza.",
  "Tu creatividad estará en su punto más alto, aprovéchala.",
  "Una conversación sincera aclarará una situación confusa.",
  "La energía positiva que transmites atraerá nuevas amistades.",
  "Una idea que habías dejado de lado volverá con fuerza.",
  "Tu esfuerzo dará resultados antes de lo que imaginas.",
  "Descubrirás una habilidad que no sabías que tenías.",
  "El optimismo será la clave para superar cualquier reto."
];

let mes = "May";

function prediccion(mes, meses, nombres, simbolos, predicciones) {
    for (let i = 0; i < 12; i++) {
        if(mes === meses[i]){
            const numeroRandom = Math.floor(Math.random() * 12);
            console.log(simbolos[i] + " " + nombres[i] + ": " + predicciones[numeroRandom]);
            break;
        }
    }
}

prediccion(mes, meses, nombres, simbolos, predicciones);