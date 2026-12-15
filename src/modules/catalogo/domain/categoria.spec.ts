import { describe, expect, test } from 'vitest';
import { CriarCategoriaProps, RecuperarCategoriaProps } from "./categoria.type";
import { Categoria } from "./categoria.entity";
import { NomeCategoriaTamanhoMaximoInvalido, NomeCategoriaTamanhoMinimoInvalido } from './categoria.exception';
import { IDEntityUUIDInvalid } from '../../../shared/domain/domain.exception';

// Suite de Teste de Unidade - Entidade Domínio
// Usando a descrição, você pode definir como um conjunto de testes ou benchmarks relacionados

describe('Entidade de Domínio: Criar Categoria', async () => {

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

describe('Entidade de Domínio: Recuperar Categoria', () => {

    test('Deve Recuperar Uma Categoria Válida', async () => {
        //Dado (Given)
        const categoriaValida: RecuperarCategoriaProps = {
            id: '5edbc79d-b724-4a39-a29b-0bfb2386920a',
            nome: 'cama'
        };

        //Quando (When) e Então (Then)
        expect(Categoria.recuperar(categoriaValida))
            .to.be.instanceof(Categoria);
    });

    test('Não Deve Recuperar Categoria Com ID Inválido (UUID Inválido)', async () => {
        //Dado (Given)
        const categoriaIdInvalido: RecuperarCategoriaProps = {
            id: '1234',
            nome: 'cama'
        };

        //Quando (When) e Então (Then)
        expect(() => Categoria.recuperar(categoriaIdInvalido))
            .toThrow(IDEntityUUIDInvalid);
    });

    test('Não Deve Recuperar Categoria Com Nome Inválido (Tamanho Mínimo)', async () => {
        //Dado (Given)
        //Nome menor que três caracteres
        const categoriaNomeInvalido: RecuperarCategoriaProps = {
            id: '5edbc79d-b724-4a39-a29b-0bfb2386920a',
            nome: 'ma'
        };

        //Quando (When) e Então (Then)
        expect(() => Categoria.recuperar(categoriaNomeInvalido))
            .toThrow(NomeCategoriaTamanhoMinimoInvalido);
    });

    test('Não Deve Recuperar Categoria Com Nome Inválido (Tamanho Máximo)', async () => {
        //Dado (Given)
        //Nome maior que 50 caracteres
        const categoriaNomeInvalido: RecuperarCategoriaProps = {
            id: '5edbc79d-b724-4a39-a29b-0bfb2386920a',
            nome: '123456789123456789123456789123456789123456789123456'
        };

        //Quando (When) e Então (Then)
        expect(() => Categoria.recuperar(categoriaNomeInvalido))
            .toThrow(NomeCategoriaTamanhoMaximoInvalido);
    });

});