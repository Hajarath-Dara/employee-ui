import { Component, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Department } from '../models/department';
import { EmployeeService } from '../services/employee.service';
import { Country } from '../models/country';
import { State } from '../models/state';
import { MatSelectChange } from '@angular/material/select';
import { City } from '../models/city';
import { Employee } from '../models/employee';
import { EmployeeListComponent } from '../employee-list/employee-list.component';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {
  employeeForm!: FormGroup;
  departments: Department[] = [];
  country: Country[] = [];
  state: State[] = [];
  city: City[] = [];
  isAdd = 'ADD';
  @ViewChild(EmployeeListComponent) employeeList!: EmployeeListComponent;
  //  Filtered dropdowns
  states: string[] = [];
  cities: string[] = [];
  constructor(private employeeService: EmployeeService,
    private fb: FormBuilder) {
  }

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      EmployeeID: ['', Validators.required],
      EmployeeName: ['', Validators.required],
      Address: ['', Validators.required],
      Department: ['', Validators.required],
      Gender: ['', Validators.required],
      Country: ['', Validators.required],
      State: ['', Validators.required],
      City: ['', Validators.required],
      IsActive: [false]
    });
    this.getDepartments();
    this.getCountry();
  }

  populateForm(emp: Employee) {
    console.log('employee data', emp);
    this.getCountry();
    this.getStates(emp.countryID);
    this.getCity(emp.stateID);
    this.employeeForm.patchValue({
      EmployeeID: emp.employeeID,
      EmployeeName: emp.employeeName,
      Address: emp.employeeAddress,
      Department: emp.departmentID,
      Country: emp.countryID,
      State: emp.stateID,
      City: emp.cityID,
      IsActive: emp.isActive,
      Gender: emp.gender
    });
    this.isAdd = 'UPDATE'
  }


  onCountryChange(event: MatSelectChange): void {
    this.getStates(event.value);
  }

  onStateChange(event: MatSelectChange): void {
    this.getCity(event.value);
  }

  getDepartments(): void {
    this.employeeService.getDepartments().subscribe({
      next: (dept: Department[]) => {
        this.departments = dept;
      }
    })
  }

  getCountry(): void {
    this.employeeService.getCountry().subscribe({
      next: (ctr: Country[]) => {
        this.country = ctr;
      }
    })
  }

  getStates(countryId: number): void {
    console.log(countryId, 'countryId');
    this.employeeService.getStates(countryId).subscribe({
      next: (st: State[]) => {
        this.state = st;
      }
    })
  }

  getCity(stateId: number): void {
    console.log(stateId, 'stateId');
    this.employeeService.getCity(stateId).subscribe({
      next: (ct: City[]) => {
        this.city = ct;
      }
    })
  }



  onSubmit(isAdd: string) {
    if (this.employeeForm.valid) {
      let employeeData: Employee = {
        employeeID: this.employeeForm.value.EmployeeID,
        employeeName: this.employeeForm.value.EmployeeName,
        employeeAddress: this.employeeForm.value.Address,
        departmentID: this.employeeForm.value.Department,
        gender: this.employeeForm.value.Gender,
        countryID: this.employeeForm.value.Country,
        stateID: this.employeeForm.value.State,
        cityID: this.employeeForm.value.City,
        isActive: this.employeeForm.value.IsActive
      }
      if (isAdd === 'ADD') {
        this.employeeService.addEmployee(employeeData).subscribe({
          next: () => {
            console.log('Employee Data:', this.employeeForm.value);
            alert('Employee saved successfully!');
            this.employeeForm.reset();
            this.states = [];
            this.cities = [];
            this.employeeList.loadEmployees();
          }
        })
      } else {
        this.employeeService.updateEmployee(employeeData).subscribe({
          next: () => {
            console.log('Employee Data:', this.employeeForm.value);
            alert('Employee saved successfully!');
            this.employeeForm.reset();
            this.states = [];
            this.cities = [];
            this.employeeList.loadEmployees();
          }
        })
      }
    } else {
      alert('Please fill all required fields.');
    }
  }

}
