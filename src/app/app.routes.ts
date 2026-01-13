import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { EmployeeListComponent } from '././modules/employee/list/list';
import { EmployeeEditComponent } from '././modules/employee/edit/edit';
import { EmployeeCreateComponent} from '././modules/employee/create/create';
import { DepartmentListComponent } from '././modules/department/list/list';
import { DepartmentEditComponent } from '././modules/department/edit/edit';
import { DepartmentCreateComponent} from '././modules/department/create/create';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { 
    path: 'employees',
    children: [
      { path: '', component: EmployeeListComponent },
      { path: 'edit', component: EmployeeEditComponent },
      { path: 'create', component: EmployeeCreateComponent }
    ]
  },
  { 
    path: 'departments',
    children: [
      { path: '', component: DepartmentListComponent },
      { path: 'edit', component: DepartmentEditComponent },
      { path: 'create', component: DepartmentCreateComponent }
    ]
  },
];
