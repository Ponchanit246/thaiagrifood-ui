import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { State } from '@progress/kendo-data-query';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';
import { DepartmentService } from '../../../services/department.service';
import { GridModule, FilterService } from '@progress/kendo-angular-grid';
import { FormBuilder, FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';

@Component({
  standalone: true,
  selector: 'app-create',
  styleUrls: ['./create.css'],
  templateUrl: './create.html',
  imports: [CommonModule, GridModule, ReactiveFormsModule],
})
export class EmployeeCreateComponent implements OnInit {
  public form!: FormGroup;
  public today!: string;
  public submitted = false;
  model: any = {};
  department: any[] = [];
  selectedFile: File | null = null;
  selectedDepartment: string | null = null;

  constructor (
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef,
    private employeeService: EmployeeService,
    private departmentService : DepartmentService
  ){}

  ngOnInit(): void {
    this.form = new FormGroup({
      employee_ID: new FormControl('', [Validators.required]),
      employee_First_name: new FormControl('', [Validators.required]),
      employee_Last_name: new FormControl('', [Validators.required]),
      gender: new FormControl('', [Validators.required]),
      date_of_Birth: new FormControl(new Date(), [Validators.required]),
      employee_Address: new FormControl(''),
      department_ID: new FormControl('', [Validators.required])
    });

    const now = new Date();
    this.today = now.toISOString().split('T')[0];
    this.getDepartmentData();
  }

  back() {
    this.router.navigate(['/employees']);
  }

  save() {
    this.submitted = true;
    if (this.form.invalid) return;

    this.model = this.form.value;

    const formData = new FormData();
    Object.keys(this.model).forEach(key => {
      formData.append(key, this.model[key]);
    });

    if (this.selectedFile) {
      formData.append('photo', this.selectedFile);
    }

    this.employeeService.createEmployee(formData).subscribe({
      next: () => {
        alert('บันทึกสำเร็จ');
        this.router.navigate(['/employees'], { relativeTo: this.route });
      },
      error: err => {
        alert(err.error);
      }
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
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  trackByDept(index: number, item: any) {
    return item.department_ID;
  }
}
