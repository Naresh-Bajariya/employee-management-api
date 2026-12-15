import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { Employee } from './interfaces/employee.interface';
import { CreateEmployeeDto } from './dto/create-employee.dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto/update-employee.dto';

@Injectable()
export class EmployeesService {
    // Temporary in-memory data storage
    private employees: Employee[] = [
        {
            id: 1,
            name: 'Naresh',
            department: 'IT',
            salary: 40000,
            isActive: true,
        },
        {
            id: 2,
            name: 'Rahul',
            department: 'HR',
            salary: 35000,
            isActive: true,
        },
        {
            id: 3,
            name: 'Amit',
            department: 'Finance',
            salary: 45000,
            isActive: false,
        },
    ];

    // Generate unique IDs during the application lifetime
    private nextId =
        Math.max(0, ...this.employees.map(emp => emp.id)) + 1;

    // Reusable salary validation method
    private parseSalary(
        value: string | undefined,
        fieldName: string,
    ): number | undefined {

        // Query parameter is optional
        if (value === undefined) {
            return undefined;
        }

        // Reject empty or non-string input
        if (typeof value !== 'string' || value.trim() === '') {
            throw new BadRequestException(
                `${fieldName} must be a valid number`,
            );
        }

        const salary = Number(value);

        // Reject invalid and negative numbers
        if (!Number.isFinite(salary) || salary < 0) {
            throw new BadRequestException(
                `${fieldName} must be a non-negative number`,
            );
        }

        return salary;
    }

    // GET: All employees with optional search
    findAll(search?: string, department?: string, isActive?: string, minSalary?: string, maxSalary?: string): Employee[] {

        let filteredEmployees = this.employees;
        // Convert and validate salary parameters
        const min = this.parseSalary(minSalary, 'minSalary');
        const max = this.parseSalary(maxSalary, 'maxSalary');

        if (
            min !== undefined &&
            max !== undefined &&
            min > max
        ) {
            throw new BadRequestException(
                'minSalary cannot be greater than maxSalary'
            );
        }

        // checking undefined becsue 0 is false 
        if (min !== undefined) {
            filteredEmployees = filteredEmployees.filter(emp => emp.salary >= min)
        }

        if (max!== undefined ) {
            filteredEmployees = filteredEmployees.filter(emp => emp.salary <= max)
        }

        if (isActive !== undefined) {

            // Validate the query parameter
            if (isActive !== 'true' && isActive !== 'false') {
                throw new BadRequestException(
                    'isActive must be true or false'
                );
            }

            // Convert string into boolean
            const status = isActive === 'true';

            // Filter employees
            filteredEmployees = filteredEmployees.filter(
                employee => employee.isActive === status
            );
        }

        // Filter by employee name
        if (search) {
            const keyword = search.trim().toLowerCase();

            filteredEmployees = filteredEmployees.filter(
                employee =>
                    employee.name.toLowerCase().includes(keyword)
            );
        }



        // Filter by department
        if (department) {
            const departmentName = department.trim().toLowerCase();

            filteredEmployees = filteredEmployees.filter(
                employee =>
                    employee.department.toLowerCase() === departmentName
            );
        }

        return filteredEmployees;
    }

    // GET: Single employee
    findOne(id: number): Employee {
        const employee = this.employees.find(
            employee => employee.id === id,
        );

        if (!employee) {
            throw new NotFoundException(
                `Employee with ID ${id} not found`,
            );
        }

        return employee;
    }

    // POST: Create employee
    create(dto: CreateEmployeeDto): Employee {
        const employee: Employee = {
            id: this.nextId++,
            name: dto.name,
            department: dto.department,
            salary: dto.salary,
            isActive: dto.isActive ?? true,
        };

        this.employees.push(employee);

        return employee;
    }

    // PATCH: Update employee
    update(id: number, dto: UpdateEmployeeDto): Employee {
        const employee = this.findOne(id);

        if (dto.name !== undefined) {
            employee.name = dto.name;
        }

        if (dto.department !== undefined) {
            employee.department = dto.department;
        }

        if (dto.salary !== undefined) {
            employee.salary = dto.salary;
        }

        if (dto.isActive !== undefined) {
            employee.isActive = dto.isActive ?? true;
        }

        return employee;
    }

    toggleStatus(id: number): Employee {
        const employee = this.findOne(id);
        employee.isActive = !employee.isActive; 

        return employee;

    }

    // DELETE: Remove employee
    remove(id: number): void {
        // Throw 404 if employee does not exist
        this.findOne(id);

        this.employees = this.employees.filter(
            employee => employee.id !== id,
        );
    }

    // Day 2: Total employee count
    count(): number {
        return this.employees.length;
    }

    // Day 2: Active employees
    findActive(): Employee[] {
        return this.employees.filter(
            employee => employee.isActive,
        );
    }

    // Day 2: Inactive employees
    findInactive(): Employee[] {
        return this.employees.filter(
            employee => !employee.isActive,
        );
    }

    // Day 2: Employee statistics
    getStats() {
        const total = this.count();
        const active = this.findActive().length;
        const inactive = this.findInactive().length;

        return {
            total,
            active,
            inactive,
        };
    }
}