import { Component, OnInit, ViewChild } from '@angular/core';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { State } from '@progress/kendo-data-query';
import { GridComponent } from '@progress/kendo-angular-grid';
import { EmployeeService } from '../../../services/employee.service';
import { DepartmentService } from '../../../services/department.service';
import { GridModule, FilterService } from '@progress/kendo-angular-grid';
import { GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { ActivatedRoute, Router, NavigationEnd, RouterModule } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-edit',
  styleUrls: ['./edit.css'],
  templateUrl: './edit.html',
  imports: [CommonModule, GridModule, RouterModule, ReactiveFormsModule],
})
export class EmployeeEditComponent implements OnInit {
  employee_ID = '';
  public form!: FormGroup;
  public today!: string;
  public submitted = false;
  department: any[] = [];
  selectedFile: File | null = null;
  selectedDepartment: string | null = null;

  constructor (
    private router: Router,
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private departmentService : DepartmentService
  ) {
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      employee_ID: new FormControl({value: '', disabled: true}),
      employee_First_name: new FormControl('', [Validators.required]),
      employee_Last_name: new FormControl('', [Validators.required]),
      gender: new FormControl('', [Validators.required]),
      date_of_Birth: new FormControl(new Date()),
      employee_Address: new FormControl(''),
      department_ID: new FormControl('', [Validators.required])
    });

    const now = new Date();
    this.today = now.toISOString().split('T')[0];
    this.getDepartmentData();

    
    this.route.queryParams.subscribe(params => {
      this.employee_ID = params['employee_ID'];
      this.getData();
    });
  }

  getData(){
    this.employeeService.get(this.employee_ID).subscribe((res) =>{
      const dob = res.date_of_Birth
        ? new Date(res.date_of_Birth).toISOString().substring(0, 10)
        : '';
        
      this.form.patchValue({
        employee_ID: res.employee_ID,
        employee_First_name: res.employee_First_name,
        employee_Last_name: res.employee_Last_name,
        gender: res.gender,
        department_ID: res.department_ID,
        employee_Address: res.employee_Address,
        date_of_Birth: dob
      });
    }); 
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  getDepartmentData () {
    this.departmentService.get().subscribe({
      next: (data) => {
        this.department = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  back() {
    this.router.navigate(['/employees']);
  }
  
  save() {
    this.submitted = true;
    if (this.form.invalid) return;

    const formData = new FormData();
    const raw = this.form.getRawValue();
    
    Object.keys(raw).forEach(key => {
        formData.append(key, raw[key]);
    });

    if (this.selectedFile) {
      formData.append('photo', this.selectedFile);
    }

    this.employeeService.updateEmployee(this.employee_ID, formData).subscribe({
      
      next: () => {
        alert('บันทึกสำเร็จ');
        this.router.navigate(['/employees'], { relativeTo: this.route });
      },
      error: err => {
        console.error(err);
        alert('บันทึกไม่สำเร็จ');
      }

    })
  }

}
