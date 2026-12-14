
export interface Employee {
    id: number;
    name: string;
    department: string;
    salary: number;
    isActive: boolean;
}

export interface EmployeeCount {
    total: number;
}

export interface EmployeeStatistics {
    total: number;
    active: number;
    inactive: number;
}
