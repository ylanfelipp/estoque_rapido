export let estoque = []

export function salvarEstoque() {
    localStorage.setItem('estoque', JSON.stringify(estoque))
}

export function recuperarEstoque() {
    estoque = JSON.parse(localStorage.getItem('estoque'))
}