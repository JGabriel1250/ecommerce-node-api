import { json } from "node:stream/consumers";
import { Categoria } from "./modules/catalogo/domain/categoria.entity"
import { RecuperarCategoriaProps } from "./modules/catalogo/domain/categoria.type";
import { DomainException } from "./shared/domain/domain.exception";
import { readFile, writeFile } from "node:fs";
import { CategoriaMap } from "./modules/catalogo/mappers/categoria.map";

try {
    
    // Criar Categoria

    let categoria: Categoria;
    categoria = Categoria.criar({nome:'mesa'});
    console.log(categoria);

    // Recuperar Categoria
    

    let propsCategoria: RecuperarCategoriaProps = {
        id:'6ad12850-abe4-49fe-967e-ab915cce9b3a',
        nome: 'cama'
    };
    let categoria2: Categoria = Categoria.recuperar(propsCategoria);
    console.log(categoria2);

    // Persistinto e Recuperando em Arquivo - File System

    let arrayCategorias = [];
    arrayCategorias.push(categoria.toDTO());
	arrayCategorias.push(categoria2.toDTO());

    writeFile('categorias.json', JSON.stringify(arrayCategorias), function (error:any) {
        if (error) throw error;
        console.log('Arquivo Salvo com Sucesso!');
        readFile('categorias.json', (error, dadoGravadoArquivo) => {
            if (error) throw error;
            console.log('Leitura de Arquivo!');
            let categoriasSalvas: [] = JSON.parse(dadoGravadoArquivo.toString());
            categoriasSalvas.forEach(categoriaJSON => {
                console.log(categoriaJSON);
                console.log(CategoriaMap.toDomain(categoriaJSON));
            })
        });
    });

} catch (error:any) {

    if (error instanceof DomainException) {
        console.log("Exceção de domínio");
        console.log(error.message);
    } else {
        console.log("Outras exeções");
        console.log(error.message);
    }

} finally {
    console.log("teste finally");
}