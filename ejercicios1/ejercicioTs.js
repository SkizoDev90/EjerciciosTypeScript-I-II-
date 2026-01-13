/*Ejercicio 1*/
var nombre;
var edad;
nombre = "Miguelo";
edad = 30;
var personaje = {
    nombre: nombre,
    edad: edad
};
/*Ejercicio 2*/
var heroe;
var poderes;
var spiderman = {
    heroe: "Peter parket",
    poderes: ["trepar", "fuerza", "agilidad", "telas de araña"]
};
/*Ejercicio 3*/
var rombo = /** @class */ (function () {
    function rombo(DiagonalVertical, DiagonalHorizontal) {
        this.DiagonalHorizontal = DiagonalHorizontal;
        this.DiagonalVertical = DiagonalVertical;
    }
    rombo.prototype.areaRombo = function () {
        return (this.DiagonalHorizontal * this.DiagonalVertical) / 2;
    };
    return rombo;
}());
var calculoArea = new rombo(6, 9);
var resultado = calculoArea.areaRombo();
console.log(resultado);
/*Ejercicio 4 */
var suma = function (a, b) { return a + b; };
console.log(suma(3, 5));
