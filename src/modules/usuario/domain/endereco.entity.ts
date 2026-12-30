import { Entity } from "../../../shared/domain/entity";
import { EnderecoMap } from "../mappers/endereco.map";
import {
    BairroEnderecoNuloOuIndefinido,
    BairroEnderecoTamanhoMaximoInvalido,
    BairroEnderecoTamanhoMinimoInvalido,
    CEPEnderecoFormatoInvalido,
    CEPEnderecoNuloOuIndefinido,
    CidadeEnderecoNulaOuIndefinida,
    EstadoEnderecoNuloOuIndefinido,
    RuaEnderecoNulaOuIndefinida,
    RuaEnderecoTamanhoMaximoInvalido,
    RuaEnderecoTamanhoMinimoInvalido
} from "./endereco.exception";
import {
    CriarEnderecoProps,
    IEndereco,
    RecuperarEnderecoProps
} from "./endereco.type";

class Endereco extends Entity<IEndereco> implements IEndereco {
    private _cep: string;
    private _rua: string;
    private _bairro: string;
    private _cidade: string;
    private _estado: string;

    public static readonly RUA_TAMANHO_MINIMO = 5;
    public static readonly RUA_TAMANHO_MAXIMO = 150;
    public static readonly BAIRRO_TAMANHO_MINIMO = 5;
    public static readonly BAIRRO_TAMANHO_MAXIMO = 50;

    // Getters e Setters
    public get cep(): string {
        return this._cep;
    }

    private set cep(value: string) {
        if (value === null || value === undefined || value.trim().length === 0) {
            throw new CEPEnderecoNuloOuIndefinido();
        }

        const regexCEP = /^\d{5}-\d{3}$/;
        if (!regexCEP.test(value.trim())) {
            throw new CEPEnderecoFormatoInvalido();
        }

        this._cep = value.trim();
    }

    public get rua(): string {
        return this._rua;
    }

    private set rua(value: string) {
        if (value === null || value === undefined || value.trim().length === 0) {
            throw new RuaEnderecoNulaOuIndefinida();
        }

        const ruaTratada = value.trim();

        if (ruaTratada.length < Endereco.RUA_TAMANHO_MINIMO) {
            throw new RuaEnderecoTamanhoMinimoInvalido();
        }

        if (ruaTratada.length > Endereco.RUA_TAMANHO_MAXIMO) {
            throw new RuaEnderecoTamanhoMaximoInvalido();
        }

        this._rua = ruaTratada;
    }

    public get bairro(): string {
        return this._bairro;
    }

    private set bairro(value: string) {
        if (value === null || value === undefined || value.trim().length === 0) {
            throw new BairroEnderecoNuloOuIndefinido();
        }

        const bairroTratado = value.trim();

        if (bairroTratado.length < Endereco.BAIRRO_TAMANHO_MINIMO) {
            throw new BairroEnderecoTamanhoMinimoInvalido();
        }

        if (bairroTratado.length > Endereco.BAIRRO_TAMANHO_MAXIMO) {
            throw new BairroEnderecoTamanhoMaximoInvalido();
        }

        this._bairro = bairroTratado;
    }

    public get cidade(): string {
        return this._cidade;
    }

    private set cidade(value: string) {
        if (value === null || value === undefined || value.trim().length === 0) {
            throw new CidadeEnderecoNulaOuIndefinida();
        }

        this._cidade = value.trim();
    }

    public get estado(): string {
        return this._estado;
    }

    private set estado(value: string) {
        if (value === null || value === undefined || value.trim().length === 0) {
            throw new EstadoEnderecoNuloOuIndefinido();
        }

        this._estado = value.trim();
    }

    // Construtor
    private constructor(endereco: IEndereco) {
        super(endereco.id);
        this.cep = endereco.cep;
        this.rua = endereco.rua;
        this.bairro = endereco.bairro;
        this.cidade = endereco.cidade;
        this.estado = endereco.estado;
    }

    // Métodos Estáticos Fábrica
    public static criar(props: CriarEnderecoProps): Endereco {
        return new Endereco(props);
    }

    public static recuperar(props: RecuperarEnderecoProps): Endereco {
        return new Endereco(props);
    }

    // Métodos (Comportamentos)
    public toDTO(): IEndereco {
        return EnderecoMap.toDTO(this);
    }
}

export { Endereco };