import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Leave } from '../../Models/leave.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {

  private apiUrl = 'http://localhost:5006/api/leaveapi';
  
  constructor(private http: HttpClient) { }

  getLeaves(): Observable<Leave[]>{
    return this.http.get<Leave[]>(this.apiUrl);
  }

  getLeave(id: number): Observable<Leave>{
    return this.http.get<Leave>(`${this.apiUrl}/${id}`);
  }

  addLeave(leave: Leave): Observable<Leave>{
    return this.http.post<Leave>(this.apiUrl, leave);
  }

}
