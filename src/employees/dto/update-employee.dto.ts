
// export class UpdateEmployeeDto {
//     name?: string;
//     department?: string;
//     salary?: number;
//     isActive?: boolean;
// }

import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeDto } from './create-employee.dto';

export class UpdateEmployeeDto extends PartialType(
    CreateEmployeeDto,
    { skipNullProperties: false },
) { }