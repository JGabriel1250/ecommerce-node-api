import { CriarCategoriaProps, ICategoria } from "./categoria.type";
import { CategoriaExceptions } from "./categoria.exception";

export class Categoria implements ICategoria {

    private _id: string;
    private _nome: string;


    private constructor(categoria: ICategoria) {
        this.id = categoria.id;
        this.nome = categoria.nome;
    }

    // Static Factory Method

    public static criar(props: CriarCategoriaProps): Categoria {
        let id = "1234"; //Refatorar para gerar id com UUID
        let { nome } = props;
        return new Categoria({id, nome});
    }


    // Getters and Setters

    public get id(): string {
        return this._id;
    }

    public set id(value: string) {
        this._id = value;
    }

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