export let operacoes = []

export function salvarOperacoes() {
    localStorage.setItem('operacoes', JSON.stringify(operacoes))
}

export function recuperarOperacoes() {
    operacoes = JSON.parse(localStorage.getItem('operacoes'))
}