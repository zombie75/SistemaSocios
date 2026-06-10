// ======================================
// CLASE SOCIO
// ======================================

class Socio {

    #activo = false;

    constructor(id, nombre, apellido, edad) {
        this.id = id;
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
    }

    activar() {
        this.#activo = true;
    }

    editarSocio(nombre, apellido, edad) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
    }

    verificarEdad() {
        return this.edad >= 18;
    }

    mostrarDatos() {
        console.log(`
ID: ${this.id}
Nombre: ${this.nombre}
Apellido: ${this.apellido}
Edad: ${this.edad}
Activo: ${this.#activo}
---------------------------
        `);
    }

    obtenerEstado() {
        return this.#activo;
    }
}

// ======================================
// CLASE SOCIOS
// ======================================

class Socios {

    static totalSocios = 0;

    constructor() {
        this.listaSocios = [];
    }

    agregarSocio(socio) {
        this.listaSocios.push(socio);
        Socios.totalSocios++;
    }

    mostrarDatos() {

        console.log("=== LISTA DE SOCIOS ===");

        for (let socio of this.listaSocios) {
            socio.mostrarDatos();
        }
    }

    static mostrarTotalSocios() {
        console.log("Total de socios registrados:", Socios.totalSocios);
    }
}

// ======================================
// PRUEBA DEL SISTEMA
// ======================================

const club = new Socios();

// Crear socios
const socio1 = new Socio(1, "Juan", "Pérez", 25);
const socio2 = new Socio(2, "María", "Gómez", 16);
const socio3 = new Socio(3, "Carlos", "López", 30);

// Agregar socios
club.agregarSocio(socio1);
club.agregarSocio(socio2);
club.agregarSocio(socio3);

// Activar un socio
console.log("=== ACTIVAR SOCIO ===");
socio1.activar();

console.log("Estado de Juan:", socio1.obtenerEstado());


// Mostrar todos los socios
console.log("\n=== MOSTRAR SOCIOS ===");
club.mostrarDatos();


// Verificar mayoría de edad
console.log("=== VERIFICAR EDAD ===");

console.log(
    socio2.nombre,
    socio2.verificarEdad()
        ? "es mayor de edad"
        : "es menor de edad"
);


// Editar socio
console.log("\n=== EDITAR SOCIO ===");

socio2.editarSocio(
    "María Fernanda",
    "Gómez Díaz",
    20
);

socio2.mostrarDatos();


// Mostrar total de socios
console.log("\n=== TOTAL DE SOCIOS ===");

Socios.mostrarTotalSocios();