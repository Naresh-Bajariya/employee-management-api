import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Departments } from './interfaces/department.interface';
import { FilterDepartmentDto } from './dto/filter-department.dto';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';

@Injectable()
export class DepartmentsService {

    departments: Departments[] = [
        {
            "id": 1,
            "name": "Information Technology",
            "code": "IT",
            "description": "Software development department",
            "isActive": true,
            "createdAt": new Date('2026-12-15T10:00:00.000Z'),
            "updatedAt": new Date('2026-12-15T10:00:00.000Z'),
        }
    ]

    private nextId =
        Math.max(0, ...this.departments.map(dep => dep.id)) + 1;

    findAll(fillters: FilterDepartmentDto = {}): Departments[] {
        const { search, isActive } = fillters

        let result = [...this.departments];

        if (search !== undefined) {
            const keyword = search.toLowerCase().trim();

            result = result.filter(
                department =>
                    department.name.toLowerCase().includes(keyword) ||
                    department.code.toLowerCase().includes(keyword),
            );
        }

        if (isActive !== undefined) {
            result = result.filter(
                (employee) => employee.isActive === isActive,
            );
        }


        return result

    }

    getStats(): {
    total: number;
    active: number;
    inactive: number;
} {
        const total = this.departments.length
        const active = this.departments.filter(dep => dep.isActive).length
        const inactive = total - active
        return {
            total, active, inactive
        }
    }


    findOne(id: number) {

        const findDepartment = this.departments.find(dep => dep.id === id);
        if (!findDepartment) {
            throw new NotFoundException(`Department with ${id}  not found `);
        }

        return findDepartment;
    }

    private validateDuplicate(
        name?: string,
        code?: string,
        excludeId?: number,
    ): void {

        const isDuplicate = this.departments.some(
            department =>
                department.id !== excludeId &&
                (
                    (name !== undefined &&
                        department.name.toLowerCase() ===
                        name.toLowerCase()) ||

                    (code !== undefined &&
                        department.code.toUpperCase() ===
                        code.toUpperCase())
                ),
        );

        if (isDuplicate) {
            throw new ConflictException(
                'Department name or code already exists',
            );
        }
    }

    create(dto: CreateDepartmentDto) {


        this.validateDuplicate(dto.name, dto.code);



        const departmentData: Departments = {
            ...dto,
            createdAt: new Date(),
            updatedAt: new Date(),
            id: this.nextId++,
            isActive: dto.isActive ?? true
        }

        this.departments.push(departmentData);

        return departmentData;
    }

    update(id: number, dto: UpdateDepartmentDto) {
        if (Object.values(dto).every(
            value => value === undefined
        )) {
            throw new BadRequestException(
                'At least one field is required for update',
            );
        }
        const department = this.findOne(id);

        this.validateDuplicate(dto.name, dto.code, id);


        department.updatedAt = new Date();

        const changes = Object.fromEntries(
            Object.entries(dto).filter(
                ([key, value]) => value !== undefined
            )
        );

        Object.assign(department, changes);

        return department;
    }



    toggleStatus(id: number): Departments {
        const department = this.findOne(id);
        department.isActive = !department.isActive;
        department.updatedAt = new Date();
        return department;

    }

    remove(id: number) {
        this.findOne(id);
        this.departments = this.departments.filter(dep => dep.id !== id);
        return {
            message: 'Department deleted successfully',
        };
    }

}
