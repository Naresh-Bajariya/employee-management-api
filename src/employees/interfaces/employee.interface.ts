
export interface Employee {
    id: number;
    name: string;
    email: string;
    department: string;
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
