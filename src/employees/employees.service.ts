import { Injectable } from '@nestjs/common';
import { Employee,EmployeeStatistics } from './interfaces/employee.interface';

@Injectable()
export class EmployeesService {
    private readonly employees: Employee[] = [
        {
            id: 1,
            name: 'Rahul Patel',
            email: 'rahul@example.com',
            department: 'Development',
            isActive: true,
        },
        {
            id: 2,
            name: 'Priya Shah',
            email: 'priya@example.com',
            department: 'HR',
            isActive: true,
        },
        {
            id: 3,
            name: 'Amit Mehta',
            email: 'amit@example.com',
            department: 'Testing',
            isActive: false,
        },
    ];

   
    // Return all employees
    findAll(): Employee[] {
        return this.employees;
    }

    // Return total number of employees
    getCount(): { total: number } {
        return {
            total: this.employees.length,
        };
    }

    findActive(): Employee[]{
        return this.employees.filter(e=>e.isActive);
    }

    findInactive(): Employee[]{
        return this.employees.filter(e => !e.isActive);
    }

    getStatistics(): EmployeeStatistics {
        return {
            total: this.getCount().total,
            active: this.findActive().length,
            inactive: this.findInactive().length,
        };
    }
}
