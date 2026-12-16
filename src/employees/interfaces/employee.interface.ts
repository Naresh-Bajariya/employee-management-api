
export type Department = 'IT' | 'HR' | 'SALES' | 'FINANCE';
export interface Employee {
    id: number;
    name: string;
    department: Department;
    salary: number;
    isActive: boolean;
    email?:string;
    phone?:string;

}

export interface EmployeeCount {
    total: number;
}

export interface EmployeeStatistics {
    total: number;
    active: number;
    inactive: number;
}
