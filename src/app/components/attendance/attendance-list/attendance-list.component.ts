import { Component, OnInit } from '@angular/core';
import { Attendance } from '../../../Models/attendance.model';
import { AttendanceService } from '../../../services/attendance/attendance.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-attendance-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './attendance-list.component.html',
  styleUrl: './attendance-list.component.css'
})
export class AttendanceListComponent implements OnInit {
  attendances: Attendance[] = [];
  isLoading = true;
  constructor(private attendanceService: AttendanceService) {}

  ngOnInit(): void {
    this.loadAttendances();
  }

  loadAttendances():void{
    setTimeout(() => {

      this.isLoading = true;
      this.attendanceService.getAttendances().subscribe((attendances) => {
        this.attendances = attendances;
        this.isLoading = false;
      },
      (error) => {
        console.error('Error fetching projects:', error);
        this.isLoading= false;
      }
      );
    }, 1000);
  }
}
