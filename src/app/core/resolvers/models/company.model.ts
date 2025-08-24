import { CompanyDTO } from "../../dtos/company.dto";

export class Company {
    name: string;
    catchPhrase: string;
    bs: string;

    constructor(company: CompanyDTO) {
        this.name = company.name;
        this.catchPhrase = company.catchPhrase;
        this.bs = company.bs;
    }
}