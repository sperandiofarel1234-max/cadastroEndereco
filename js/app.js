import { Endereco } from "./classes.js";
import { validarEndereco, criarItemLista } from "./utils.js";

// Array de endereços (estado da aplicação)
let enderecos = [];

// DOM
const form = document.getElementById("formEndereco");
const lista = document.getElementById("listaEnderecos");

// Evento SEM HTML inline
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const rua = document.getElementById("rua").value;
    const cidade = document.getElementById("cidade").value;
    const estado = document.getElementById("estado").value;

    if (!validarEndereco(rua, cidade, estado)) {
        alert("Preencha todos os campos!");
        return;
    }

    const novoEndereco = new Endereco(rua, cidade, estado);
    enderecos.push(novoEndereco);

    atualizarLista();
    form.reset();
});

// Programação funcional
const atualizarLista = () => {
    lista.innerHTML = "";

    // map()
    enderecos.map(end => criarItemLista(end.descricao()))
        .forEach(item => lista.appendChild(item));

    // Exemplo find()
    const encontrado = enderecos.find(e => e.cidade === "São Paulo");
    console.log("Endereco em SP:", encontrado);

    // Exemplo reduce()
    const total = enderecos.reduce((acc) => acc + 1, 0);
    console.log("Total de endereços:", total);
};
