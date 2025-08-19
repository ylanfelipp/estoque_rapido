class Operacao {
    constructor(dataEntrada, tipo, descricao, produto, quantidade) {
        this.dataEntrada = dataEntrada.toLocaleDateString()
        this.tipo = tipo
        this.descricao = descricao
        this.produto = produto
        this.quantidade = quantidade
    }
}

export default Operacao