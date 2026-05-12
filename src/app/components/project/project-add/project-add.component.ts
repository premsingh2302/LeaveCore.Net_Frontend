import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ProjectService } from '../../../services/project/project.service';
import { Project } from '../../../Models/project.model';
import { HttpClientModule } from '@angular/common/http';
 
@Component({
  selector: 'app-project-add',
  standalone: true,
  imports: [RouterModule, HttpClientModule, ReactiveFormsModule],  // Use ReactiveFormsModule
  templateUrl: './project-add.component.html',
  styleUrls: ['./project-add.component.scss']
})
export class ProjectAddComponent {
  projectForm: FormGroup;
 
  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private router: Router
  ) {
this.projectForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
    });
  }
 
  onSubmit() {
    if (this.projectForm.valid) {
      const newProject: Project = this.projectForm.value;
      console.log(newProject);
      this.projectService.addProject(newProject).subscribe(
        (response) => {
          console.log('Project added successfully:', response);
          this.router.navigate(['/project']);
        },
        (error) => {
          console.error('Error adding project:', error);
        }
      );
    }
  }
}