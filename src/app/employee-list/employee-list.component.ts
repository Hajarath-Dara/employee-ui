import { Component, OnInit, ViewChild, AfterViewInit, Output, EventEmitter } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee';
import { EmployeeList } from '../models/employee-list';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

   displayedColumns: string[] = [
    'employeeID',
    'employeeName',
    'employeeAddress',
    'departmentName',
    'cityName',
    'isActive',
    'actions'
  ];
  employee!: Employee;
  dataSource = new MatTableDataSource<EmployeeList>();
  @Output() employeeData = new EventEmitter<Employee>();

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
  }
  

  ngAfterViewInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe((data: EmployeeList[]) => {
      this.dataSource.data = data;
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
    });
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
   // Edit button
  editEmployee(employee: Employee): void {
    this.employeeService.getEmployeeById(employee.employeeID).subscribe({next:(emp: Employee) => {
    console.log("Edit Employee:", emp);

        this.employee = emp;
        this.employeeData.emit(emp);
    }});
    // Navigation or Dialog Popup
    // Example: this.router.navigate(['/employee/edit', employee.employeeID]);
  }

   // Delete button
  deleteEmployee(id: number) {
    if (confirm("Are you sure you want to delete this employee?")) {
      this.employeeService.deleteEmployeeById(id).subscribe({
        next: () => {
          alert("Employee deleted successfully");
          this.loadEmployees(); // Refresh table
        },
        error: err => {
          console.error(err);
          alert("Error deleting employee");
        }
      });
    }
  }

}
