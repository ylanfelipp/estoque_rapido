import { estoque, recuperarEstoque, salvarEstoque } from "../database/estoque.js"
import { operacoes, recuperarOperacoes, salvarOperacoes } from "../database/operacoes.js"
import Operacao from "../models/Operacao.js"
import Produto from "../models/Produto.js"

window.addEventListener('DOMContentLoaded', () => {
    recuperarOperacoes()
    recuperarEstoque()
})

const btnLancar = document.getElementById("lancar")
const corpoLancamentos = document.getElementById('corpo-lancamentos')

btnLancar.addEventListener('click', (e) => {
    e.preventDefault()
    const nome = document.getElementById("produto")
    const quantidade = document.getElementById("quantidade")
    const tipo = document.getElementById('tipo')
    const descricao = document.getElementById('descricao')

    if (parseInt(quantidade.value) == 0) {
        throw new Error("Produto comprado em quantidade insuficientes")
    }

    if (tipo.value.trim() === "" || descricao.value.trim() === "" || nome.value.trim() === "") {
        throw new Error("Valores inválidos.")
    }
    
    const produto = new Produto(
        nome.value,
        parseInt(quantidade.value)
    )
    
    const operacao = new Operacao(
        new Date(),
        tipo.value,
        descricao.value,
        nome,
        parseInt(quantidade.value)
    )

    nome.value = ""
    quantidade.value = "0"
    tipo.value = ""
    descricao.value = ""
    
    estoque.push(produto)
    operacoes.push(operacao)
    salvarEstoque()
    salvarOperacoes()
    window.location.reload()
})

operacoes.forEach((operacao) => {
    corpoLancamentos.innerHTML += `
        <tr>
            <td>${operacao.dataEntrada}</td>
            <td>${operacao.tipo}</td>
            <td>${operacao.descricao}</td>
            <td>${operacao.produto}</td>
            <td>${operacao.quantidade}</td>
        </tr>
    `
})

