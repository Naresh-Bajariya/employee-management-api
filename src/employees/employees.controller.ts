import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Employee, EmployeeStatistics } from './interfaces/employee.interface';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { FilterEmployeeDto } from './dto/filter-employee.dto.ts';

@Controller('employees')
export class EmployeesController {

    constructor(
        private readonly employeesService: EmployeesService
    ) {

    }

    // GET /employees?search=naresh
    @Get()
    findAll(@Query() filters: FilterEmployeeDto) {
        return this.employeesService.findAll(filters);
    }

    // findAll(
    //     @Query('search') search?: string,
    //     @Query('department') department?: string,
    //     @Query('isActive') isActive?: string,
    //     @Query('minSalary') minSalary?: string,
    //     @Query('maxSalary') maxSalary?: string,
    // ): Employee[] {
    //     return this.employeesService.findAllV1(
    //         search,
    //         department,
    //         isActive,
    //         minSalary,
    //         maxSalary,
    //     );
    // }

    // Preserve Day 2 listing endpoint
    @Get('all')
    getAll(): Employee[] {
        return this.employeesService.findAll();
    }


    // GET /employees/count
    @Get('count')
    count(): number {
        return this.employeesService.count();
    }

    // GET /employees/active
    @Get('active')
    findActive(): Employee[] {
        return this.employeesService.findActive();
    }

    // GET /employees/inactive
    @Get('inactive')
    findInactive(): Employee[] {
        return this.employeesService.findInactive();
    }

    // GET /employees/stats
    @Get('stats')
    getStats(): EmployeeStatistics {
        return this.employeesService.getStats();
    }

    // GET /employees/1
    @Get(':id')
    findOne(
        @Param('id', ParseIntPipe) id: number,
    ): Employee {
        return this.employeesService.findOne(id);
    }

    // POST /employees
    @Post()
    create(@Body() dto: CreateEmployeeDto): Employee {
        return this.employeesService.create(dto);
    }

    // PATCH /employees/1
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateEmployeeDto,
    ): Employee {
        return this.employeesService.update(id, dto);
    }
    @Patch(':id/toggle-status')
    toggleStatus(
        @Param('id', ParseIntPipe) id: number
    ): Employee {
        return this.employeesService.toggleStatus(id);
    }


    // DELETE /employees/1
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id', ParseIntPipe) id: number): void {
        this.employeesService.remove(id);
    }
}
