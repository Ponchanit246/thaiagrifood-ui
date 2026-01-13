import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { State, toDataSourceRequestString } from '@progress/kendo-data-query';

export interface Employee {
  employeeID: number;
  firstName: string;
  lastName: string;
  position: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = 'https://pornchanitl-testprogrammer.azurewebsites.net/api/Employees';

  constructor(
    private http: HttpClient
  ) {}

  public loadEmployeeData(state: State): Observable<any> {
    const queryStr = `${toDataSourceRequestString(state)}`;
    return this.http.get<any>(`${this.apiUrl}/GetDataGridEmployeeData?${queryStr}`);
  }

  public get(employee_ID: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/Get/${employee_ID}`);
  }

  public createEmployee(data: FormData) {
    return this.http.post( this.apiUrl + '/Create', data);
  }

  public updateEmployee(employee_ID: string, data: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/Update/${employee_ID}`, data);
  }

  public deleteEmployee(employee_ID: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Delete/${employee_ID}`);
  }

}
