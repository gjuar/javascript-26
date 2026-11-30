alert("¡Bienvenidos a la primera entrega!")
const currentYear = 2026
const name = prompt("¿Cúal es tu nombre?")
const placeBirth = prompt("¿Dónde naciste?")
const birthYear = parseInt(prompt("¿En que año naciste?"))

const currentAge = currentYear - birthYear

alert("Hola " + name + ". " + "Si en el año " + birthYear + " naciste en " + placeBirth + " hoy en día, tenes " + currentAge + " años. Y si naciste en otro lugar, también.")

console.log("Estamos en el año " + currentYear)
console.log("Tu nombre es " + name)
console.log("y naciste en el año " + birthYear)
console.log("Tu edad actual es " + currentAge + " años.")