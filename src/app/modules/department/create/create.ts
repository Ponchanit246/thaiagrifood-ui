import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { State } from '@progress/kendo-data-query';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentService} from '../../../services/department.service'
import { GridModule, FilterService } from '@progress/kendo-angular-grid';
import { FormBuilder, FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-create',
  styleUrls: ['./create.css'],
  templateUrl: './create.html',
  imports: [CommonModule, GridModule, ReactiveFormsModule],
})
export class DepartmentCreateComponent implements OnInit {
  public form!: FormGroup;
  public submitted = false;

  constructor (
    private router: Router,
    private route: ActivatedRoute,
    private departmentService: DepartmentService,
  ){}

  ngOnInit(): void {
    this.form = new FormGroup({
      department_ID: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z0-9]+$')]),
      department_Name: new FormControl('', [Validators.required]),
      department_Address: new FormControl('')
    });
  }

  back() {
    this.router.navigate(['/departments']);
  }

  save() {
    this.submitted = true;
    if (this.form.invalid) return;

    const formData = new FormData();
    formData.append("Department_ID", this.form.value.department_ID);
    formData.append("Department_Name", this.form.value.department_Name);
    formData.append('Department_Address', this.form.value.department_Address);

    for (const pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    this.departmentService.createDepartment(formData).subscribe({
      next: () => {
        alert('บันทึกสำเร็จ');
        this.router.navigate(['/departments'], { relativeTo: this.route });
      },
      error: err => {
        alert('บันทึกไม่สำเร็จ');
      }
    });
  }
}
