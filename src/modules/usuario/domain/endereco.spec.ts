import { describe, expect, it } from "vitest";
import { Endereco } from "./endereco.entity";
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
import { CriarEnderecoProps } from "./endereco.type";

const criarPropsValidas = (override?: Partial<CriarEnderecoProps>): CriarEnderecoProps => ({
    cep: "49360-000",
    rua: "Rua Capitão Manoel Gomes",
    bairro: "Centro",
    cidade: "Boquim",
    estado: "SE",
    ...override
});

describe("Entidade Endereço", () => {
    it("Deve criar um endereço válido", () => {
        const props = criarPropsValidas();
        const endereco = Endereco.criar(props);

        expect(endereco).toBeInstanceOf(Endereco);
        expect(endereco.id).toBeDefined();
        expect(endereco.cep).toBe(props.cep);
        expect(endereco.rua).toBe(props.rua);
        expect(endereco.bairro).toBe(props.bairro);
        expect(endereco.cidade).toBe(props.cidade);
        expect(endereco.estado).toBe(props.estado);
    });

    it("Não deve criar um endereço com CEP nulo ou indefinido", () => {
        expect(() => Endereco.criar(criarPropsValidas({ cep: "" }))).toThrow(CEPEnderecoNuloOuIndefinido);
        expect(() => Endereco.criar(criarPropsValidas({ cep: null as unknown as string }))).toThrow(CEPEnderecoNuloOuIndefinido);
        expect(() => Endereco.criar(criarPropsValidas({ cep: undefined as unknown as string }))).toThrow(CEPEnderecoNuloOuIndefinido);
    });

    it("Não deve criar um endereço com CEP em formato inválido", () => {
        expect(() => Endereco.criar(criarPropsValidas({ cep: "49360000" }))).toThrow(CEPEnderecoFormatoInvalido);
        expect(() => Endereco.criar(criarPropsValidas({ cep: "4936-000" }))).toThrow(CEPEnderecoFormatoInvalido);
        expect(() => Endereco.criar(criarPropsValidas({ cep: "abcde-fgh" }))).toThrow(CEPEnderecoFormatoInvalido);
        expect(() => Endereco.criar(criarPropsValidas({ cep: " 49360-000 " }))).toThrow(CEPEnderecoFormatoInvalido);
    });

    it("Não deve criar um endereço com rua nula ou indefinida", () => {
        expect(() => Endereco.criar(criarPropsValidas({ rua: "" }))).toThrow(RuaEnderecoNulaOuIndefinida);
        expect(() => Endereco.criar(criarPropsValidas({ rua: null as unknown as string }))).toThrow(RuaEnderecoNulaOuIndefinida);
        expect(() => Endereco.criar(criarPropsValidas({ rua: undefined as unknown as string }))).toThrow(RuaEnderecoNulaOuIndefinida);
    });

    it("Não deve criar um endereço com rua abaixo do tamanho mínimo", () => {
        expect(() => Endereco.criar(criarPropsValidas({ rua: "Rua" }))).toThrow(RuaEnderecoTamanhoMinimoInvalido);
    });

    it("Não deve criar um endereço com rua acima do tamanho máximo", () => {
        const ruaLonga = "A".repeat(Endereco.RUA_TAMANHO_MAXIMO + 1);
        expect(() => Endereco.criar(criarPropsValidas({ rua: ruaLonga }))).toThrow(RuaEnderecoTamanhoMaximoInvalido);
    });

    it("Não deve criar um endereço com bairro nulo ou indefinido", () => {
        expect(() => Endereco.criar(criarPropsValidas({ bairro: "" }))).toThrow(BairroEnderecoNuloOuIndefinido);
        expect(() => Endereco.criar(criarPropsValidas({ bairro: null as unknown as string }))).toThrow(BairroEnderecoNuloOuIndefinido);
        expect(() => Endereco.criar(criarPropsValidas({ bairro: undefined as unknown as string }))).toThrow(BairroEnderecoNuloOuIndefinido);
    });

    it("Não deve criar um endereço com bairro abaixo do tamanho mínimo", () => {
        expect(() => Endereco.criar(criarPropsValidas({ bairro: "Bair" }))).toThrow(BairroEnderecoTamanhoMinimoInvalido);
    });

    it("Não deve criar um endereço com bairro acima do tamanho máximo", () => {
        const bairroLongo = "B".repeat(Endereco.BAIRRO_TAMANHO_MAXIMO + 1);
        expect(() => Endereco.criar(criarPropsValidas({ bairro: bairroLongo }))).toThrow(BairroEnderecoTamanhoMaximoInvalido);
    });

    it("Não deve criar um endereço com cidade nula ou indefinida", () => {
        expect(() => Endereco.criar(criarPropsValidas({ cidade: "" }))).toThrow(CidadeEnderecoNulaOuIndefinida);
        expect(() => Endereco.criar(criarPropsValidas({ cidade: null as unknown as string }))).toThrow(CidadeEnderecoNulaOuIndefinida);
        expect(() => Endereco.criar(criarPropsValidas({ cidade: undefined as unknown as string }))).toThrow(CidadeEnderecoNulaOuIndefinida);
    });

    it("Não deve criar um endereço com estado nulo ou indefinido", () => {
        expect(() => Endereco.criar(criarPropsValidas({ estado: "" }))).toThrow(EstadoEnderecoNuloOuIndefinido);
        expect(() => Endereco.criar(criarPropsValidas({ estado: null as unknown as string }))).toThrow(EstadoEnderecoNuloOuIndefinido);
        expect(() => Endereco.criar(criarPropsValidas({ estado: undefined as unknown as string }))).toThrow(EstadoEnderecoNuloOuIndefinido);
    });
});