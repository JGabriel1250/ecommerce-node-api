import { CriarCategoriaProps, ICategoria, RecuperarCategoriaProps } from "./categoria.type";
import { CategoriaExceptions } from "./categoria.exception";
import { randomUUID } from "node:crypto";
import { Entity } from "../../../shared/domain/entity";
import { CategoriaMap } from "../mappers/categoria.map";

export class Categoria extends Entity<ICategoria> implements ICategoria {

   
    private _nome: string;


    private constructor(categoria: ICategoria) {
        super(categoria.id);
        this.nome = categoria.nome;
    }

    // Static Factory Method

    public static criar(props: CriarCategoriaProps): Categoria {
        let { nome } = props;
        return new Categoria({nome});
    }

    public static recuperar(props: RecuperarCategoriaProps): Categoria {
        return new Categoria(props);
    }

    // Métodos

    public toDTO(): ICategoria {
        return CategoriaMap.toDTO(this);
    }


    // Getters and Setters

    public get nome(): string {
        return this._nome;
    }
    
    public set nome(value: string) {

        if (value === null || value === undefined) {
            throw new CategoriaExceptions.NomeCategoriaNuloOuIndefinido;
        }

        if (value.trim().length < 3) {
            throw new CategoriaExceptions.NomeCategoriaTamanhoMinimoInvalido;
        }

        if (value.trim().length > 50) {
            throw new CategoriaExceptions.NomeCategoriaTamanhoMaximoInvalido;
        }
        
        this._nome = value;
    }


}