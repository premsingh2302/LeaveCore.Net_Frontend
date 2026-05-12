import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProjectService } from '../../../services/project/project.service';
import { Project } from '../../../Models/project.model';
@Component({
  selector: 'app-project-edit',
  standalone: true,
  imports: [RouterModule, HttpClientModule, ReactiveFormsModule],
  templateUrl: './project-edit.component.html',
  styleUrl: './project-edit.component.css'
})
export class ProjectEditComponent implements OnInit{
  projectForm: FormGroup;
  ProjectId!: number;

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.projectForm = this.fb.group({
      ProjectId: Number,
      name: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params =>{
      this.ProjectId = +params.get('id')!;
      this.loadProject();
    });
  }

  loadProject():void{
    
    this.projectService.getProject(this.ProjectId).subscribe(project => {
      this.projectForm.patchValue(project);
    });
  }

  onSubmit(): void{
    if (this.projectForm.valid){
      this.projectForm.value.id = this.ProjectId;
      this.projectService.updateProject(this.ProjectId, this.projectForm.value).subscribe(() => {
        console.log(this.ProjectId, this.projectForm);
        this.router.navigate(['/project']);
      });
    }
  }
}
