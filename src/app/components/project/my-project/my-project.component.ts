import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../../services/project/project.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-project',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-project.component.html',
  styleUrl: './my-project.component.css'
})
export class MyProjectComponent implements OnInit {
  
  project:any = null;
  private user:any = null;
  isLoading = true;
  constructor(private projectService: ProjectService, private router: Router) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading = true;

    const userJson = localStorage.getItem('user');
    if (!userJson) {
        console.error('No user data found in localStorage');
        this.isLoading = false;
        return;
    }
    const user = JSON.parse(userJson);
    console.log(user);
    if (!user || !user.projectId) {
        console.error('Invalid user data found in localStorage');
        this.isLoading = false;
        return;
    }
    // Fetch projects using user ID
    this.projectService.getProject(user.projectId).subscribe(
        (projects) => {
            this.project = projects;
            console.log(this.project);
            this.isLoading = false;
        },
        (error) => {
            console.error('Error fetching projects:', error);
            this.isLoading = false;
        }
    );
}

  

}
