interface IEndereco {

    id?: string;
    cep: string;
    rua: string;
    bairro: string;
    cidade: string;
    estado: string;
}

// Atributos necessários para criar um endereço (id é gerado automaticamente)
type CriarEnderecoProps = Omit<IEndereco, 'id'>;

// Atributos necessários para recuperar um endereço (id passa a ser obrigatório)
type RecuperarEnderecoProps = Required<IEndereco>;

export {
    IEndereco,
    CriarEnderecoProps,
    RecuperarEnderecoProps
};