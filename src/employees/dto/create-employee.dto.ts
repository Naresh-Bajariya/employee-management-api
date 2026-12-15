
// What is! in TypeScript ?
// It is a definite assignment assertion.
// It tells TypeScript that this property will be assigned before use.It does not initialize the property or validate its value.
export class CreateEmployeeDto {
    name!: string;
    department!: string;
    salary!: number;
    isActive!: boolean;
}