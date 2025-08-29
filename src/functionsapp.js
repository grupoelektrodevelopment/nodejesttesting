
    export function sumar(a, b) {
        const c = a + b;
        console.log('sumando', a, '+', b)
        return c;
    }

    export function multiplicar(a,b) {
        const c = a*b;        
        console.log('mutiplicando', a, '*', b)
        return c
    }
    export function divide(a, b) {
        console.log('el valor a dividir', a,b)
        if (b === 0) {
            throw new Error("Cannot divide by zero");
        }
        return a / b;
    }