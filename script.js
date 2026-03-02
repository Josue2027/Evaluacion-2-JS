// JAVASCRIPT FINAL EVALUATION

// 1. Obtener el number input con id "numberInput".
// 1. Obtener el text input con id "textInput".
// 2. Obtener los 5 botones.
// 3. Obtener el contenedor "output".
// 4. Asignar evento click a cada botón. Nota: Puedes esperar al final a construir las funciones
// 5. Crear 5 funciones.

let number = document.getElementById("numberInput").value;
let texto = document.getElementById("textInput");
let button1 = document.getElementById("btn1");
let button2 = document.getElementById("btn2");
let button3 = document.getElementById("btn3");
let button4 = document.getElementById("btn4");
let button5 = document.getElementById("btn5");
let container = document.getElementById("output"); 

button1.onclick = mostrarOddNumbers;
button2.onclick = textoInput;
button3.onclick = calculateFactorial;
button4.onclick = 
button5.onclick = mostrarMultiples;

// ----------------------------------------------------
// FUNCTION 1: showOddNumbers
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del number input.
// - Usar un ciclo for desde 1 hasta el número.
// - Mostrar SOLO números impares usando if.
// - Crear un div por cada número.
// - Agregar al contenedor.

function mostrarOddNumbers() {
    let container = ("");
    let div = document.createElement("div");
    for (let i = 1; i < number; i++) {
        if (number % 1) {
            document.textContent = result;
        }else{
            document.textContent = "Impar";
        }
        
    }
}
// ----------------------------------------------------
// FUNCTION 2: checkLanguage (IF - ELSE IF)
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el texto del input.

// - Usar if / else if para comparar:
//
//   si el texto es "javascript"
//        mostrar: "Great choice! JavaScript is powerful!"
//
//   de lo contrario si el texto es "python"
//        mostrar: "Nice! Python is very popular!"
//
//   de lo contrario si es "PHP"
//        mostrar: "PHP is strong for backend!"
//
//   else
//        mostrar: "Language not recognized."
//
// - Mostrar el mensaje directo en el contenedor.
function textoInput() {
    let container = ("");
    if (texto === "JavaScript") {
    document.textContent = "Great choice! JavaScript is powerful!";
} else if (texto === "Python"){
    document.textContent = "Nice! Python is very popular!";
}else if(texto === "PHP"){
    document.textContent = "PHP is strong for backend!"
}else{
    document.textContent = "Language not recognized."
}
}
    
// ----------------------------------------------------
// FUNCTION 3: calculateFactorial
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del Number input.

// - Crear i = 1.
// - Crear result = 1.
// - Usar while mientras i <= valor del input.
// - Multiplicar result *= i.
// - Incrementar i en 1.
// - Mostrar resultado final en el contenedor.

function calculateFactorial() {
    let i = 1;
    let result = 1;
    while (i<=number) {
        result *= i; i ++;
        document.text.Content = result;
    }
}
// ----------------------------------------------------
// FUNCTION 4: reverseNumbers
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del number input .

// - Usar un for descendente desde el número hasta 1.
// - Crear div por cada número.
// - Agregar al contenedor.

function reverseNumbers() {
    let container = ("");
    let number = document.getElementById("numberInput").value;
    for (let i= 1; i < number; index++) {
        const element = array[index];
        
    }
}

// ----------------------------------------------------
// FUNCTION 5: showMultiples
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el número del input.
// - Usar un ciclo for desde 1 hasta el número ingresado.
// - Mostrar SOLO los múltiplos de 3. Hint: usar IF y operador Modulo .
// - Crear un div por cada número.
// - Agregar el div al contenedor.

function mostrarMultiples() {
    let value = ("numberInput").value;
    for (let i = 1; i < numberInput; i++) {
        
        
    }
}