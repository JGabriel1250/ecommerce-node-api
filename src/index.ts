import { Categoria } from "./modules/catalogo/domain/categoria.entity"
import { DomainException } from "./shared/domain/domain.exception";

try {
    let categoria = Categoria.criar({nome: 'teste'});
    console.log(categoria);

} catch (error:any) {

    if (error instanceof DomainException) {
        console.log(error.message)
    }
} finally {
    console.log("teste finally")
}