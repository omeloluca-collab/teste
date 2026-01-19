const matrizGastos = [
    ["Alimentação", 0],
    ["Transporte", 0],
    ["Lazer", 0],
    ["Outros", 0],
    ["Total", 0],
]
//Funções utilitarias
const obterElemento = (id) => document.getElementById(id);
const valorNegativo = (valor) => valor < 0;
const somaValor = (total, valor) => total + valor;
const limparCampos = () => obterElemento('valor').value = '';
const formataMoeda = (valor) => valor.toFixed(2).replace('.', ',');

export class ControleGastos {
    constructor(categorias) {
        this.gastos = categorias.map(categoria => ({
            nome: categoria,
            valor: 0
        }));
    }

    adicionarGasto(categoriaNome, valor) {
        const categoria = this.gastos.find(c => c.nome === categoriaNome);
        if (categoria) {
            categoria.valor += valor;
        }
    }

    calcularTotal() {
        return this.gastos.reduce((total, gasto) => total + gasto.valor, 0);
    }

    obterGastos() {
        return this.gastos;
    }
}
