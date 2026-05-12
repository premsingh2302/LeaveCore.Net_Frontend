import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Leave } from '../../../Models/leave.model';
import { LeaveService } from '../../../services/leave/leave.service';

@Component({
  selector: 'app-leaves-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leaves-list.component.html',
  styleUrl: './leaves-list.component.css'
})
export class LeavesListComponent {
  leaves: Leave[] = [];
  isLoading = true;
  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
    this.loadLeaves();
  }

  loadLeaves():void{
    setTimeout(() => {

      this.isLoading = true;
      this.leaveService.getLeaves().subscribe((leaves) => {
        this.leaves = leaves;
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
