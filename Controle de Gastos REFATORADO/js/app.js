import { ControleGastos } from './classes.js';
import {
    obterElemento,
    formatarMoeda,
    valorInvalido,
    limparCampo
} from './utils.js';

const categorias = ['Alimentação', 'Transporte', 'Lazer', 'Outros'];
const controle = new ControleGastos(categorias);

const form = obterElemento('form-gastos');
const inputValor = obterElemento('valor');
const selectCategoria = obterElemento('categoria');

const atualizarInterface = () => {
    controle.obterGastos().forEach(({ nome, valor }) => {
        obterElemento(nome).textContent =
            `${nome}: R$ ${formatarMoeda(valor)}`;
    });

    obterElemento('Total').textContent =
        `Total: R$ ${formatarMoeda(controle.calcularTotal())}`;
};

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const valor = parseFloat(inputValor.value);
    const categoria = selectCategoria.value;

    if (valorInvalido(valor)) {
        alert('Informe um valor válido maior que zero.');
        return;
    }

    controle.adicionarGasto(categoria, valor);
    atualizarInterface();
    limparCampo(inputValor);
});
