import { CreateCustomerDto } from "./dto/create-customer.dto";
import { Injectable } from '@nestjs/common';
import { Customer } from './interfaces/customer.interface';

@Injectable()
export class CustomerService {
    private customers: Customer[] = [];

    getAllCustomer(): Customer[]{
        return this.customers;
    }

    createCustomer(createCustomerDto: CreateCustomerDto): Customer{
        const customer: Customer = {
            id: Date.now(),
            ...createCustomerDto
        }
        this.customers.push(customer);
        return customer;
    }
}
