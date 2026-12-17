import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { DepartmentsService } from './departments.service';
import { FilterDepartmentDto } from './dto/filter-department.dto';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { Departments } from './interfaces/department.interface';
import { UpdateDepartmentDto } from './dto/update-department.dto';

@Controller('departments')
export class DepartmentsController {

    constructor(
        private readonly department: DepartmentsService
    ) { }

    @Get()
    findAll(@Query() filters: FilterDepartmentDto) {
        return this.department.findAll(filters)
    }

    @Get('stats')
    getStats() {
        return this.department.getStats();

    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.department.findOne(id);
    }

    @Post()
    create(@Body() dto: CreateDepartmentDto): Departments {
        return this.department.create(dto)
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateDepartmentDto): Departments {
        return this.department.update(id, dto)
    }

    @Patch(':id/toggle-status')
    toggleStatus(@Param('id', ParseIntPipe) id: number) {
        return this.department.toggleStatus(id);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.department.remove(id);
    }

}
