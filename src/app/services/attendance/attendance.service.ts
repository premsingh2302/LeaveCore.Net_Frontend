import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Attendance } from '../../Models/attendance.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {
  private apiUrl = 'http://localhost:5006/api/attendanceapi';
  
  constructor(private http: HttpClient) { }

  getAttendances(): Observable<Attendance[]>{
    return this.http.get<Attendance[]>(this.apiUrl);
  }

  getAttendance(id: number): Observable<Attendance>{
    return this.http.get<Attendance>(`${this.apiUrl}/${id}`);
  }

  addAttendance(project: Attendance): Observable<Attendance>{
    return this.http.post<Attendance>(this.apiUrl, project);
  }

}
