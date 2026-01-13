var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
/*Ejercicio1 */
var animal = /** @class */ (function () {
    function animal(raza, mamifero, ruido, otrosDeRaza) {
        this.raza = raza;
        this.mamifero = mamifero;
        this.ruido = ruido;
        this.otrosDeRaza = otrosDeRaza;
    }
    return animal;
}());
var perro = new animal("perro", true, "ladrido", ["doberman", "pitbull", "chiuaua"]);
console.log(perro);
/*Ejercicio 2*/
var rectangulo = /** @class */ (function () {
    function rectangulo(base, altura) {
        this.altura = altura;
        this.base = base;
    }
    rectangulo.prototype.calcularArea = function () {
        return this.altura * this.base;
    };
    return rectangulo;
}());
var pieza = new rectangulo(4, 5);
console.log(pieza.calcularArea());
/*Ejercicio3*/
var geometrica = /** @class */ (function () {
    function geometrica(base, altura) {
        this.altura = altura;
        this.base = base;
    }
    geometrica.prototype.calcularArea = function () {
        return this.altura * this.base;
    };
    return geometrica;
}());
var triangulo = /** @class */ (function (_super) {
    __extends(triangulo, _super);
    function triangulo(base, altura) {
        var _this = _super.call(this, base, altura) || this;
        _this.altura = altura;
        _this.base = base;
        return _this;
    }
    triangulo.prototype.calcularAreaTriangulo = function () {
        return (this.altura * this.base) / 2;
    };
    return triangulo;
}(geometrica));
var rectan = new geometrica(4, 5);
var triang = new triangulo(5, 2);
console.log(rectan.calcularArea());
console.log(triang.calcularAreaTriangulo());
/*Ejercicio4*/
function getVillano(nombre, edad, arma) {
    var mensaje;
    if (edad) {
        if (arma == "") {
            arma = "pistola";
        }
        return mensaje = nombre + " tiene una edad de: " + edad + " y arma: " + arma;
    }
    else {
        return mensaje = nombre + " no sabemos su edad pero tiene este arma:" + arma;
    }
}
;
console.log(getVillano("Mario", "", "pistola"));
/*Ejercicio 5*/
var obtenerDoble = function (a, b) { return (a + b) * 2; };
var obtenerTriple = function (a, b, c) { return (a + b + c) * 3; };
console.log(obtenerDoble(5, 6));
console.log(obtenerTriple(5, 6, 9));
/*Ejercicio 6*/
var tipo = "reptil";
var peculiaridad = "camuflarse";
var camaleon = {
    tipo: tipo,
    peculiaridad: peculiaridad
};
function validar(animal) {
    if (!String(animal.tipo)) {
        return false;
    }
    ;
    if (!String(animal.peculiaridad)) {
        return false;
    }
    ;
    return true;
}
validar(camaleon) ? console.log("Animal valido") : console.log("Animal no valido");
