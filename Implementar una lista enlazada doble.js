class Nodo {
    constructor(v) {
        this.valor = v;
        this.siguiente = null;
        this.anterior = null;
    }
}

class ListaDoblementeEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
    }

    existe(v) {
        let n = this.cabeza;
        while (n) {
            if (n.valor === v) return true;
            n = n.siguiente;
        }
        return false;
    }

    agregar(v) {
        if (this.existe(v)) return false; 
        const n = new Nodo(v);
        if (!this.cabeza) {
            this.cabeza = n;
            this.cola = n;
        } else {
            n.anterior = this.cola;
            this.cola.siguiente = n;
            this.cola = n;
        }
    }

    borrarValor(v) {
        let n = this.cabeza;
        while (n) {
            if (n.valor === v) {
                if (n === this.cabeza) {
                    this.cabeza = n.siguiente;
                    if (this.cabeza) this.cabeza.anterior = null;
                } else if (n === this.cola) {
                    this.cola = n.anterior;
                    this.cola.siguiente = null;
                } else {
                    n.anterior.siguiente = n.siguiente;
                    n.siguiente.anterior = n.anterior;
                }
                if (!this.cabeza) this.cola = null;
                return true;
            }
            n = n.siguiente;
        }
        return false;
    }

    borrar() {
        if (!this.cola) return null;
        const v = this.cola.valor;
        if (this.cabeza === this.cola) {
            this.cabeza = null;
            this.cola = null;
        } else {
            this.cola = this.cola.anterior;
            this.cola.siguiente = null;
        }
        return v;
    }

    iterarDir() {
        let n = this.cabeza;
        const valores = [];
        while (n) {
            valores.push(n.valor);
            n = n.siguiente;
        }
        return valores.join(' <-> ');
    }

    iterarRev() {
        let n = this.cola;
        const valores = [];
        while (n) {
            valores.push(n.valor);
            n = n.anterior;
        }
        return valores.join(' <-> ');
    }
}

const lista = new ListaDoblementeEnlazada();
lista.agregar(1); lista.agregar(2); lista.agregar(3);
console.log(`Dir: ${lista.iterarDir()}`); 
lista.borrarValor(2);
console.log(`Dir: ${lista.iterarDir()}`); 
lista.borrar();
console.log(`Rev: ${lista.iterarRev()}`); 