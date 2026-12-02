import { Categoria } from "./modules/catalogo/domain/categoria.entity"

try {
    let categoria = Categoria.criar({nome: 'teste'});
    console.log(categoria);

} catch (error:any) {
    console.log(error.message)
} finally {
    console.log("teste finally")
}