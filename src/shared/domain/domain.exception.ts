export class DomainException extends Error {
    constructor(mesg: string) {
        super(mesg);
        this.name = 'DomainException';
        this.message = 'Exceção de domínio genérico';
        Error.captureStackTrace(this, this.constructor)
    }
}