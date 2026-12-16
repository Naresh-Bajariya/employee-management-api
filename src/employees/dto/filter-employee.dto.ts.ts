import { Transform } from 'class-transformer';
import {
    IsOptional,
    IsString,
    IsBoolean,
    IsNumber,
    Min,
    IsNotEmpty,
} from 'class-validator';

export class FilterEmployeeDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    search?: string;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    department?: string;

    // Convert query strings into boolean values
    @IsOptional()
    @Transform(({ value }) => {
        if (value === 'true') return true;
        if (value === 'false') return false;

        // Invalid values will fail @IsBoolean()
        return value;
    })
    @IsBoolean()
    isActive?: boolean;

    // Convert a non-empty numeric string into a number
    @IsOptional()
    @Transform(({ value }) => {
        if (typeof value === 'string' && value.trim() !== '') {
            return Number(value);
        }

        return value;
    })
    @IsNumber()
    @Min(0)
    minSalary?: number;

    @IsOptional()
    @Transform(({ value }) => {
        if (typeof value === 'string' && value.trim() !== '') {
            return Number(value);
        }

        return value;
    })
    @IsNumber()
    @Min(0)
    maxSalary?: number;
}