import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { State } from '@progress/kendo-data-query';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentService} from '../../../services/department.service'
import { GridModule, FilterService } from '@progress/kendo-angular-grid';
import { FormBuilder, FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-edit',
  styleUrls: ['./edit.css'],
  templateUrl: './edit.html',
  imports: [CommonModule, GridModule, ReactiveFormsModule],
})
export class DepartmentEditComponent implements OnInit {
  department_ID = '';
  public form!: FormGroup;
  public submitted = false;

  constructor (
    private router: Router,
    private route: ActivatedRoute,
    private departmentService : DepartmentService
  ) {
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      department_ID: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z0-9]+$')]),
      department_Name: new FormControl('', [Validators.required]),
      department_Address: new FormControl('')
    });
    
    this.route.queryParams.subscribe(params => {
      this.department_ID = params['department_ID'];
      this.getData();
    });
  }

  getData(){
    this.departmentService.getDepartment(this.department_ID).subscribe((res) =>{
      this.form.patchValue({
        department_ID: res.department_ID,
        department_Name: res.department_Name,
        department_Address: res.department_Address
      });
    }); 
  }

  back() {
    this.router.navigate(['/departments']);
  }
  

  save() {
    this.submitted = true;
    if (this.form.invalid) return;

    const formData = new FormData();
    const raw = this.form.getRawValue();
    
    Object.keys(raw).forEach(key => {
        formData.append(key, raw[key]);
    });
    
    this.departmentService.updateDepartment(this.department_ID, formData).subscribe({
      
      next: () => {
        alert('บันทึกสำเร็จ');
        this.router.navigate(['/departments'], { relativeTo: this.route });
      },
      error: err => {
        alert('บันทึกไม่สำเร็จ');
      }

    })
  }
}
