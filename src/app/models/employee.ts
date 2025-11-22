export interface Employee {
  employeeID: number;
  employeeName: string;
  employeeAddress?: string;
  departmentID: number;
  gender: string;
  countryID: number;
  stateID: number;
  cityID: number;
  isActive?: boolean;
}
