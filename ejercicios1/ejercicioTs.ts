/*Ejercicio 1*/
let nombre : string;
let edad : number;

nombre="Miguelo";
edad = 30;

let personaje = {
    nombre:nombre,
    edad:edad
}

/*Ejercicio 2*/
let heroe : string;
let poderes : string[]; 

let spiderman = {
    heroe: "Peter parket",
    poderes: ["trepar", "fuerza", "agilidad","telas de araña"]
}

/*Ejercicio 3*/

class rombo {
    DiagonalVertical : number;
    DiagonalHorizontal : number;

    constructor (DiagonalVertical:number,DiagonalHorizontal:number){
        this.DiagonalHorizontal = DiagonalHorizontal;
        this.DiagonalVertical = DiagonalVertical;
    }
    areaRombo(){
        return (this.DiagonalHorizontal*this.DiagonalVertical)/2;
    }
}
let calculoArea = new rombo(6,9);
let resultado = calculoArea.areaRombo();
console.log(resultado);

/*Ejercicio 4 */

let suma = (a:number,b:number):number => a + b;
console.log(suma(3,5));

