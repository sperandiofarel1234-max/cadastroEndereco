// Função pura de validação
export const validarEndereco = (rua, cidade, estado) => {
    return rua && cidade && estado;
};

// Função para criar elemento
export const criarItemLista = (texto) => {
    const li = document.createElement("li");
    li.textContent = texto;
    return li;
};
