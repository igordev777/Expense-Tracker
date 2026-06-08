const inputDescricao = document.querySelector("#inputDescricao")
const inputValor = document.querySelector("#inputValor")
const selectTipo = document.querySelector("#selectTipo")
const listaTransacoes = document.querySelector('#listaTransacoes')
const saldoTotal = document.querySelector('#saldoTotal')
const totalEntradas = document.querySelector('#totalEntradas')
const totalSaidas = document.querySelector('#totalSaidas')
const botaoAdicionar = document.querySelector('#botaoAdicionar')

let transacoes = JSON.parse(localStorage.getItem('transacoes')) || []

function salvarTransacoes() {
    localStorage.setItem('transacoes', JSON.stringify(transacoes))
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}

function atualizarResumo() {
    const entradas = transacoes
        .filter(transacao => transacao.tipo === "entrada")
        .reduce((acumulador, transacao) => acumulador + transacao.valor, 0)

    const saidas = transacoes
        .filter(transacao => transacao.tipo === "saida")
        .reduce((acumulador, transacao) => acumulador + transacao.valor, 0)

    const saldo = entradas - saidas

    saldoTotal.textContent = formatarMoeda(saldo)
    totalEntradas.textContent = formatarMoeda(entradas)
    totalSaidas.textContent = formatarMoeda(saidas)
}

function renderizarTransacoes() {
    listaTransacoes.innerHTML = ""

    transacoes.forEach(transacao => {
        const itemDaLista = document.createElement('li')
        const descricao = document.createElement('span')
        const valor = document.createElement('span')
        const tipo = document.createElement('span')
        const botaoRemover = document.createElement('button')

        itemDaLista.classList.add('transacao')
        itemDaLista.classList.add(transacao.tipo)

        descricao.textContent = transacao.descricao
        botaoRemover.textContent = 'Remover'

        if (transacao.tipo === "entrada") {
            valor.textContent = `+ ${formatarMoeda(transacao.valor)}`
            valor.classList.add('valor-entrada')
            tipo.textContent = 'Entrada'
        } else {
            valor.textContent = `- ${formatarMoeda(transacao.valor)}`
            valor.classList.add('valor-saida')
            tipo.textContent = 'Saída'
        }

        botaoRemover.addEventListener('click', () => {
            removerTransacao(transacao.id)
        })

        itemDaLista.append(descricao, valor, tipo, botaoRemover)
        listaTransacoes.append(itemDaLista)
    })

    atualizarResumo()
}

function adicionarTransacao() {
    const descricao = inputDescricao.value.trim()
    const valor = Number(inputValor.value)
    const tipo = selectTipo.value

    if (descricao === "") {
        alert('Digite uma descrição.')
        return
    }

    if (inputValor === "" || valor <= 0) {
        alert('Digite um valor válido.')
        return
    }

    const novaTransacao = {
        id: Date.now(),
        descricao: descricao,
        valor: valor,
        tipo: tipo
    }

    transacoes.push(novaTransacao)
    salvarTransacoes()
    renderizarTransacoes()

    inputDescricao.value = ""
    inputValor.value = ""
    selectTipo.value = "entrada"
    inputDescricao.focus()
}

function removerTransacao(id) {
    transacoes = transacoes.filter(transacao => transacao.id !== id)
    salvarTransacoes()
    renderizarTransacoes()
}

botaoAdicionar.addEventListener('click', adicionarTransacao)

inputDescricao.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
        adicionarTransacao()
    }
})

inputValor.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
        adicionarTransacao()
    } 
})

renderizarTransacoes()
