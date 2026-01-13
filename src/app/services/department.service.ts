import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { State, toDataSourceRequestString } from '@progress/kendo-data-query';

export interface Department {
  DepartmentID: number;
  firstName: string;
  lastName: string;
  position: string;
}

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl = 'https://pornchanitl-testprogrammer.azurewebsites.net/api/Departments';

  constructor(
    private http: HttpClient
  ) {}

  public loadDepartmentData(state: State): Observable<any> {
    const queryStr = `${toDataSourceRequestString(state)}`;
    return this.http.get<any>(`${this.apiUrl}/GetDataGridDepartmentData?${queryStr}`);
  }

  public get() : Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/Get`)
  }

  public getDepartment(department_ID: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/GetDepartment/${department_ID}`);
  }

  createDepartment(data: FormData) {
    return this.http.post( this.apiUrl + '/Create', data);
  }

  public useCheck(department_ID: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/UseCheck/${department_ID}`);
  }

  public updateDepartment(department_ID: string, data: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/Update/${department_ID}`, data);
  }

  public deleteDepartment(department_ID: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Delete/${department_ID}`);
  }

}
