import { Transform } from "class-transformer";
import { IsOptional, IsString, IsNotEmpty, IsBoolean } from "class-validator";

export class FilterDepartmentDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    search?: string;

    @IsOptional()
    @Transform(({ value }) => {
        if (value === 'true') return true;
        if (value === 'false') return false;
        return value;
    })
    @IsBoolean()
    isActive?: boolean;
}
