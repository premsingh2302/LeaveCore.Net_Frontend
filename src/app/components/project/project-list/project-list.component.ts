import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../../services/project/project.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Project } from '../../../Models/project.model';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css'
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  isLoading = true;
  constructor(private projectService: ProjectService, private router: Router) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects():void{
    setTimeout(() => {

      this.isLoading = true;
        this.projectService.getProjects().subscribe((projects) => {
          this.projects = projects;
          this.isLoading = false;
        },
        (error) => {
          console.error('Error fetching projects:', error);
          this.isLoading= false;
        }
      );
    }, 1000);
  }

  editProject(id:any):void{
    this.router.navigate(['/project/edit/', id]);
  }

  deleteProject(id:any):void {
    console.log(id);
    if(confirm('Are you sure you want to delete this project?')){
      this.projectService.deleteProject(id).subscribe(() => {
        this.loadProjects();
      })
    }
  }

}
