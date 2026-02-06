// Salgadinhos R$ 48,90 cada 100 unidades 
// • Docinhos R$ 42,90 cada 20 unidades 
// • 
// Refrigerantes 2 litros R$ 8,99 por unidade 
// • Descartáveis 
// • Copos R$ 12,99 pacote com 100 unidades 
// • Pratos R$ 4,99 pacote com 10 unidades 
// o Kit garfo e faca R$ 7,99 pacote com 10 unidades 
// • 
// Aluguel de mesas com cadeiras R$ 17,99 por conjunto
//  (1 mesa com 4 cadeiras) 
// • 
// Aluguel de karaokê R$ 27,99 a cada duas horas 
// • 
// Aluguel do espaço para festa R$ 239,99 por hora

const salgadinhos = 48.90
const docinhos = 42.90
const Refrigerante = 8.99
const copos = 12.99
const pratos = 4.99
const kits = 7.99
const aluguelMesa = 17.99
const aluguelKaraoke = 27.99
const aluguelEspaco = 239.99


const pessoas = parseInt(prompt("Quantas pessoas irão ir?"))
const adulto = parseInt(prompt("Quantos Adultos irão ir?"))
const crianca = parseInt(prompt("Quantas crianças irão ir?"))
const hora = parseFloat(prompt("Qual a quantidade de horas da festa?"))

const totalSalgado = pessoas * 18
const valorTotalSalgado = (totalSalgado * salgadinhos) / 100

const totalDocinho = pessoas * 6
const valorDocinho = (totalDocinho * docinhos) / 20

const totalRefrigerante = pessoas * 1
const valorRefrigenrante = (totalRefrigerante * Refrigerante) / 2

const totalCopo = copos * 5
const valorCopo = (totalCopo * copos) / 100

const prato = pessoas * 2
const valorPrato = (prato * pratos) /10

const totalKit = pessoas * 2
const valorKit = (totalKit * kits)


const descartaveisJuntos = valorCopo + valorKit + valorPrato

const totalMesa = pessoas / 4
const ValorMesa = totalMesa * aluguelMesa

const valorKaraoke = hora * aluguelKaraoke

const valorEspaco = hora * aluguelEspaco

const valorAdulto = (valorEspaco + valorKaraoke + ValorMesa) / adulto

const valorTotal = valorTotalSalgado + valorDocinho + valorRefrigenrante + descartaveisJuntos + ValorMesa + valorKaraoke + valorEspaco

alert(`O total de convididados são ${pessoas}, onde ${adulto}  são adultos e ${crianca} são crianças.
    O total de duração será de ${hora} horas.
    O valor total da festa é R$ ${valorTotal.toFixed(2)}
    O valor por adulto será R$ ${valorAdulto.toFixed(2)}
    O valor dos salgados será R$ ${valorTotalSalgado.toFixed(2)}
    O valor dos doces será R$ ${valorDocinho.toFixed(2)}
    O valor dos refrigerantes será R$ ${valorRefrigenrante.toFixed(2)}
    O valor dos itens descartaveis será R$ ${descartaveisJuntos.toFixed(2)}
    O valor da mesa será R$ ${ValorMesa.toFixed(2)}
    O valor do karaokê será R$ ${valorKaraoke.toFixed(2)}
    O valor do espaço será R$ ${valorEspaco.toFixed(2)}


    `
)