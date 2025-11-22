import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department } from '../models/department';
import { Country } from '../models/country';
import { State } from '../models/state';
import { City } from '../models/city';
import { Employee } from '../models/employee';
import { EmployeeList } from '../models/employee-list';

@Injectable({
  providedIn: 'root'
})

export class EmployeeService {
  private baseUrl = 'https://localhost:7244/api/'; // ✅ Your API URL

  constructor(private http: HttpClient) { }

  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.baseUrl}Employee/GetDepartments`);
  }

  getCountry(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.baseUrl}Employee/GetCountry`);
  }

  getStates(countryId: number): Observable<State[]> {
    return this.http.get<State[]>(`${this.baseUrl}Employee/states/${countryId}`)
  }

  getCity(stateId: number): Observable<City[]> {
    return this.http.get<City[]>(`${this.baseUrl}Employee/cities/${stateId}`)
  }
  addEmployee(empData: Employee): Observable<any> {
    return this.http.post(`${this.baseUrl}Employee/CreateEmployee`, empData);
  }
  getEmployees() {
    return this.http.get<EmployeeList[]>(`${this.baseUrl}Employee/EmployeeList`);
  }

  deleteEmployee(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
   getEmployeeById(employeeId: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.baseUrl}Employee/GetEmployeeByID/${employeeId}`)
  }

  updateEmployee(empData: Employee): Observable<any> {
    return this.http.put(`${this.baseUrl}Employee/Update/${empData.employeeID}`, empData);
  }

   deleteEmployeeById(employeeId: number): Observable<Employee> {
    return this.http.delete<Employee>(`${this.baseUrl}Employee/Delete/${employeeId}`)
  }

}
