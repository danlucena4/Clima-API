setTimeout(()=>{ // NÃO ESPERA SER TERMINADA PRO CÓDIGO CONTINUAR
    const soma2 = x*y;
    console.log(soma2);
},5000);

const x=10; // ESPERA SER TERMINADA PRO CÓDIGO CONTINUAR
const y=5;

const soma = x+y;
console.log(soma);