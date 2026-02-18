// Classe Endereco
export class Endereco {
    constructor(rua, cidade, estado) {
        this.rua = rua;
        this.cidade = cidade;
        this.estado = estado;
    }

    descricao() {
        return `${this.rua} - ${this.cidade}/${this.estado}`;
    }
}
