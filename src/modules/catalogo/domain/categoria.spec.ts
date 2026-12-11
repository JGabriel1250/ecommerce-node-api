import { describe, expect, test } from 'vitest';
import { CriarCategoriaProps } from "./categoria.type";
import { Categoria } from "./categoria.entity";
import { NomeCategoriaTamanhoMaximoInvalido, NomeCategoriaTamanhoMinimoInvalido } from './categoria.exception';

// Suite de Teste de Unidade - Entidade Domínio
// Usando a descrição, você pode definir como um conjunto de testes ou benchmarks relacionados

describe('Entidade de Domínio: Categoria', async () => {

    // Teste define um conjunto de expectativas relacionadas. 
    test('Deve Criar Uma Categoria Válida', async () => {
        
        //Dado (Given)
        const categoriaValida: CriarCategoriaProps = {
            nome: 'cama'
        };

         //Quando (When) e Então (Then)
        expect(Categoria.criar(categoriaValida))
        .to.be.instanceof(Categoria);
    })

    test('Não Deve Criar Categoria Com Nome Inválido (Tamanho Mínimo)', async () => {

        //Dado (Given)
        //Nome menor que três caracteres
        const categoriaNomeInvalido: CriarCategoriaProps = {
            nome: 'ca'
        };

        //Quando (When) e Então (Then)
        expect(() => Categoria.criar(categoriaNomeInvalido))
            .toThrow(NomeCategoriaTamanhoMinimoInvalido);

    });

    test('Não Deve Criar Categoria Com Nome Inválido (Tamanho Máximo)', async () => {

        //Dado (Given)
        //Nome maior que 50 caracteres
        const categoriaNomeInvalido: CriarCategoriaProps = {
            nome: '123456789123456789123456789123456789123456789123456'
        };

        //Quando (When) e Então (Then)
        expect(() => Categoria.criar(categoriaNomeInvalido))
            .toThrowError(NomeCategoriaTamanhoMaximoInvalido);

    });

});
