import { Controller, Get } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Employee, EmployeeStatistics } from './interfaces/employee.interface';

@Controller('employees')
export class EmployeesController {

    constructor(
        private readonly employeesService: EmployeesService
    ) {

    }


    @Get()
    findAll(): Employee[] {
        return this.employeesService.findAll();
    }

    // GET /api/employees/count
    @Get('count')
    getCount(): { total: number } {
        return this.employeesService.getCount();
    }

    @Get('active')
    findActive(): Employee[] {
        return this.employeesService.findActive();
    }

    @Get('inactive')
    findInactive(): Employee[]{
        return this.employeesService.findInactive();

    }

    @Get('stats')
    getStatistics():EmployeeStatistics{
        return this.employeesService.getStatistics();
    }
}
