import { randomUUID } from "node:crypto";
import { METHODS } from "node:http";

//Método que verifica se é a instância de uma entidade

const isEntity = (v: any): v is Entity<any> => {
    return v instanceof Entity;
};

export abstract class Entity<T> {

    private _id: string;

    constructor(id?: string) {
        this.id = id ? id : randomUUID();
    }

    //  GETERRS AND SETTERS

    public get id(): string {
        return this._id;
    }
    public set id(value: string) {
        this._id = value;
    }



// METHODS

 public equals(object?: Entity<T>): boolean {
        if (object == null || object == undefined) {
          return false
        }
    
        if (this === object) {
          return true
        }
    
        if (!isEntity(object)) {
          return false
        }
    
        return this._id == object._id
    }
}    