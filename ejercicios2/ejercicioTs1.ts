/*Ejercicio1 */
class animal {
    raza :string;
    mamifero :boolean;
    ruido :any;
    otrosDeRaza :any[];

    constructor(raza :string,mamifero :boolean,ruido :any,otrosDeRaza :any[]){
        this.raza=raza;
        this.mamifero=mamifero;
        this.ruido=ruido;
        this.otrosDeRaza=otrosDeRaza;
    }
}
let perro = new animal("perro",true,"ladrido",["doberman","pitbull","chiuaua"]);

console.log(perro);

/*Ejercicio 2*/
class rectangulo {
    base : number;
    altura : number;

    constructor(base : number,altura : number) {
        this.altura=altura;
        this.base=base;
    }
    calcularArea(){
        return this.altura*this.base;
    }
}

let pieza = new rectangulo(4,5);
console.log(pieza.calcularArea());

/*Ejercicio3*/
class geometrica {
    base : number;
    altura : number;

    constructor(base : number,altura : number) {
        this.altura=altura;
        this.base=base;
    }
    calcularArea(){
        return this.altura*this.base;
    }
}
class triangulo extends geometrica{
    
    constructor(base : number,altura : number) {
        super(base,altura);
        this.altura=altura;
        this.base=base;
    }
    calcularAreaTriangulo(){
        return (this.altura*this.base)/2;
    }
}
let rectan = new geometrica(4,5);
let triang = new triangulo(5,2);
console.log(rectan.calcularArea());
console.log(triang.calcularAreaTriangulo());

/*Ejercicio4*/
function getVillano(nombre:string,edad:any,arma:string){
    let mensaje:string;
    if(edad){
        if(arma == ""){
            arma = "pistola";
        }
        return mensaje = nombre + " tiene una edad de: " + edad + " y arma: " +arma;
    }else{
        return mensaje = nombre + " no sabemos su edad pero tiene este arma:" + arma
    }
};
console.log(getVillano("Mario","","pistola"));

/*Ejercicio 5*/
let obtenerDoble = ( a:number, b:number ) => (a + b) * 2;
let obtenerTriple = ( a:number, b:number, c:number )=>(a + b +c) * 3;

console.log(obtenerDoble(5,6));
console.log(obtenerTriple(5,6,9));

/*Ejercicio 6*/
let tipo: string = "reptil";
let peculiaridad: string = "camuflarse";

interface IAnimal {
    tipo: string;
    peculiaridad: string;
}

let camaleon = {
    tipo: tipo,
    peculiaridad: peculiaridad
}

function validar(animal:IAnimal){
    if(!String(animal.tipo)){return false;};
    if(!String(animal.peculiaridad)){return false;};
    return true;
}
validar(camaleon) ? console.log("Animal valido") : console.log("Animal no valido");