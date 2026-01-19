export const obterElemento = (id) => document.getElementById(id);

export const formatarMoeda = (valor) =>
    valor.toFixed(2).replace('.', ',');

export const valorInvalido = (valor) =>
    isNaN(valor) || valor <= 0;

export const limparCampo = (campo) => {
    campo.value = '';
};
