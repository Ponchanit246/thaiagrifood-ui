import { Component, OnInit, ViewChild } from '@angular/core';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { State } from '@progress/kendo-data-query';
import { Button } from '@progress/kendo-angular-buttons';
import { IconsModule } from '@progress/kendo-angular-icons';
import { GridComponent } from '@progress/kendo-angular-grid';
import { pencilIcon, trashIcon } from '@progress/kendo-svg-icons';
import { EmployeeService } from '../../../services/employee.service';
import { GridModule, FilterService } from '@progress/kendo-angular-grid';
import { GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { ActivatedRoute, Router, NavigationEnd, RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-list',
  styleUrls: ['./list.css'],
  templateUrl: './list.html',
  imports: [CommonModule, GridModule, Button, IconsModule, RouterModule],
})
export class EmployeeListComponent implements OnInit {;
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
  private apiUrl = 'https://pornchanitl-testprogrammer.azurewebsites.net/';

  constructor (
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private employeeService: EmployeeService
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
    this.employeeService.loadEmployeeData(this.state).subscribe(res => {
      const mapped = res.data.map((x: any) => ({
        ...x,
        date_of_Birth: x.date_of_Birth ? new Date(x.date_of_Birth) : null,
        date_Joined: x.date_Joined ? new Date(x.date_Joined) : null
      }));

      this.gridData = {
        data: mapped,
        total: res.total
      };
      
      this.cdr.detectChanges();
    });
  }

  addHandler() {
    this.router.navigate(['create'], { relativeTo: this.route });
  }

  editHandler(item: any) {
    this.router.navigate(['edit'], { queryParams: { employee_ID: item.employee_ID }, relativeTo: this.route });
  }

  deleteHandler(item: any) {
    if (!confirm(`ต้องการลบ ${item.employee_First_name} หรือไม่?`)) return;

    this.employeeService.deleteEmployee(item.employee_ID).subscribe({
      next: () => {
        this.loadData();
      },
      error: err => {
        alert(err.error);
      }
    });
  }

  openPhoto(photo: string) {
    const url = `${this.apiUrl}/uploads/${photo}`;
    window.open(url, '_blank');
  }


}
