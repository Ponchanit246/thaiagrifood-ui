import { Component, OnInit, ViewChild } from '@angular/core';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { State } from '@progress/kendo-data-query';
import { Button } from '@progress/kendo-angular-buttons';
import { GridComponent } from '@progress/kendo-angular-grid';
import { pencilIcon, trashIcon } from '@progress/kendo-svg-icons';
import { DepartmentService } from '../../../services/department.service';
import { GridModule, FilterService } from '@progress/kendo-angular-grid';
import { GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { ActivatedRoute, Router, NavigationEnd, RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
  imports: [CommonModule, GridModule, Button, RouterModule],
})
export class DepartmentListComponent implements OnInit {
  public state: State = {
    skip: 0,
    take: 30
  }
  public gridData: GridDataResult = {
    data: [],
    total: 0
  };
  pencilIcon = pencilIcon;
  trashIcon = trashIcon;
  filterService!: FilterService;
  @ViewChild(GridComponent) grid!: GridComponent;

  constructor (
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private departmentService: DepartmentService,
  ){}
  
  ngOnInit() {
    this.state.skip = 0;
    this.loadData();

    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        this.state.skip = 0;
        
        if (this.grid) this.grid.skip = 0;
        
        this.loadData();
      });
  }
  

  public onStateChange(state: DataStateChangeEvent): void {
    this.state = {
      ...state,
      skip: state.skip ?? 0
    };

    if (this.grid) this.grid.skip = this.state.skip;

    this.loadData();
  }

  public selectionChange(): void {
    this.state.skip = 0;
    this.loadData();
  }

  public loadData(): void {
    this.departmentService.loadDepartmentData(this.state).subscribe(res => {
      this.gridData = {
        data: res.data,
        total: res.total
      };
      
      this.cdr.markForCheck();
    });
  }

  addHandler() {
    this.router.navigate(['create'], { relativeTo: this.route });
  }

  editHandler(item: any) {
    this.router.navigate(['edit'], { queryParams: { department_ID: item.department_ID }, relativeTo: this.route });
  }

  deleteHandler(item: any) {
    this.departmentService.useCheck(item.department_ID).subscribe(isUsed => {
      if (isUsed) {
        alert('ไม่สามารถลบได้ เนื่องจากแผนกนี้ถูกใช้งานอยู่');
        return;
      }

      if (!confirm(`ต้องการลบ ${item.department_Name} หรือไม่?`)) return;

      this.departmentService.deleteDepartment(item.department_ID).subscribe(() => {
        this.loadData();
      });
    });
  }
}
