import { DomainException } from "../../../shared/domain/domain.exception";

class EnderecoException extends DomainException {
    constructor(message: string = '⚠️ Exceção de Domínio Genérica da Entidade Endereço') {
        super(message);
        this.name = 'EnderecoException';
        Object.setPrototypeOf(this, EnderecoException.prototype);
    }
}

class CEPEnderecoNuloOuIndefinido extends EnderecoException {
    public constructor(message: string = '⚠️ O CEP do endereço é nulo ou indefinido.') {
        super(message);
        this.name = 'CEPEnderecoNuloOuIndefinido';
        Object.setPrototypeOf(this, CEPEnderecoNuloOuIndefinido.prototype);
    }
}

class CEPEnderecoFormatoInvalido extends EnderecoException {
    public constructor(message: string = '⚠️ O CEP do endereço está no formato incorreto.') {
        super(message);
        this.name = 'CEPEnderecoFormatoInvalido';
        Object.setPrototypeOf(this, CEPEnderecoFormatoInvalido.prototype);
    }
}

class RuaEnderecoNulaOuIndefinida extends EnderecoException {
    public constructor(message: string = '⚠️ A rua do endereço é nula ou indefinida.') {
        super(message);
        this.name = 'RuaEnderecoNulaOuIndefinida';
        Object.setPrototypeOf(this, RuaEnderecoNulaOuIndefinida.prototype);
    }
}

class RuaEnderecoTamanhoMinimoInvalido extends EnderecoException {
    public constructor(message: string = '⚠️ A rua do endereço não possui um tamanho mínimo válido.') {
        super(message);
        this.name = 'RuaEnderecoTamanhoMinimoInvalido';
        Object.setPrototypeOf(this, RuaEnderecoTamanhoMinimoInvalido.prototype);
    }
}

class RuaEnderecoTamanhoMaximoInvalido extends EnderecoException {
    public constructor(message: string = '⚠️ A rua do endereço não possui um tamanho máximo válido.') {
        super(message);
        this.name = 'RuaEnderecoTamanhoMaximoInvalido';
        Object.setPrototypeOf(this, RuaEnderecoTamanhoMaximoInvalido.prototype);
    }
}

class BairroEnderecoNuloOuIndefinido extends EnderecoException {
    public constructor(message: string = '⚠️ O bairro do endereço é nulo ou indefinido.') {
        super(message);
        this.name = 'BairroEnderecoNuloOuIndefinido';
        Object.setPrototypeOf(this, BairroEnderecoNuloOuIndefinido.prototype);
    }
}

class BairroEnderecoTamanhoMinimoInvalido extends EnderecoException {
    public constructor(message: string = '⚠️ O bairro do endereço não possui um tamanho mínimo válido.') {
        super(message);
        this.name = 'BairroEnderecoTamanhoMinimoInvalido';
        Object.setPrototypeOf(this, BairroEnderecoTamanhoMinimoInvalido.prototype);
    }
}

class BairroEnderecoTamanhoMaximoInvalido extends EnderecoException {
    public constructor(message: string = '⚠️ O bairro do endereço não possui um tamanho máximo válido.') {
        super(message);
        this.name = 'BairroEnderecoTamanhoMaximoInvalido';
        Object.setPrototypeOf(this, BairroEnderecoTamanhoMaximoInvalido.prototype);
    }
}

class CidadeEnderecoNulaOuIndefinida extends EnderecoException {
    public constructor(message: string = '⚠️ A cidade do endereço é nula ou indefinida.') {
        super(message);
        this.name = 'CidadeEnderecoNulaOuIndefinida';
        Object.setPrototypeOf(this, CidadeEnderecoNulaOuIndefinida.prototype);
    }
}

class EstadoEnderecoNuloOuIndefinido extends EnderecoException {
    public constructor(message: string = '⚠️ O estado do endereço é nulo ou indefinido.') {
        super(message);
        this.name = 'EstadoEnderecoNuloOuIndefinido';
        Object.setPrototypeOf(this, EstadoEnderecoNuloOuIndefinido.prototype);
    }
}

export {
    EnderecoException,
    CEPEnderecoNuloOuIndefinido,
    CEPEnderecoFormatoInvalido,
    RuaEnderecoNulaOuIndefinida,
    RuaEnderecoTamanhoMinimoInvalido,
    RuaEnderecoTamanhoMaximoInvalido,
    BairroEnderecoNuloOuIndefinido,
    BairroEnderecoTamanhoMinimoInvalido,
    BairroEnderecoTamanhoMaximoInvalido,
    CidadeEnderecoNulaOuIndefinida,
    EstadoEnderecoNuloOuIndefinido
};