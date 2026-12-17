import { Transform } from "class-transformer";
import { IsBoolean, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, MinLength, ValidateIf } from "class-validator";

export class CreateDepartmentDto {

    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    name: string

    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim().toUpperCase() : value
    )
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    @MaxLength(10)
    @Matches(/^[A-Z]+$/, {
        message: 'Code must contain only uppercase letters',
    })
    code: string

    @IsOptional()
    @IsString()
    @MaxLength(250)
    description: string

    @ValidateIf((object, value) => value !== undefined)
    @IsBoolean()
    isActive?: boolean;

}
