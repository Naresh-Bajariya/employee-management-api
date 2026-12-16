
// What is! in TypeScript ?
// It is a definite assignment assertion.
// It tells TypeScript that this property will be assigned before use.It does not initialize the property or validate its value.
// 



import { Transform } from 'class-transformer';
import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength,
    IsNumber,
    Min,
    IsBoolean,
    IsEmail,
    IsOptional,
    IsIn,
    Max,
    Matches,
    ValidateIf,
} from 'class-validator';
import { emit } from 'process';
import { Department } from '../interfaces/employee.interface';

export class CreateEmployeeDto {
    // Employee name must be a valid string
    @Transform(({ value }) =>
        typeof value === 'string'
            ? value.trim()
            : value
    )
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(100)
    name: string;

    // Department cannot be empty
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    @IsIn(['IT', 'HR', 'SALES', 'FINANCE'])
    department!: Department;

    // Salary must be a non-negative number
    @IsNumber()
    @Min(10000)
    @Max(1000000)
    salary: number;

    // Only true or false is allowed
    @ValidateIf((object, value) => value !== undefined)
    @IsBoolean()
    isActive?: boolean;

    @Transform(({ value }) =>
        typeof value === 'string'
            ? value.trim().toLowerCase()
            : value
    )
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    email:string

    @IsString()
    // @MinLength(10)
    // @MaxLength(10)
    @Matches(/^[0-9]{10}$/, {
        message: 'Phone number must contain exactly 10 digits',
    })
    phone!:string;
}