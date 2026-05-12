import { NgModule } from "@angular/core";
import { Routes, RouterModule } from '@angular/router';
import { ProjectListComponent } from "./components/project/project-list/project-list.component";
import { ProjectAddComponent } from "./components/project/project-add/project-add.component";
import { HomeComponent } from "./components/home/home.component";
import { ProjectEditComponent } from "./components/project/project-edit/project-edit.component";
import { LoginComponent } from "./components/auth/login/login.component";
import { RegisterComponent } from "./components/auth/register/register.component";
import { AdminGuard } from "./guards/admin.guard";
import { UnauthorizedComponent } from "./components/auth/unauthorized/unauthorized.component";
import { MyProjectComponent } from "./components/project/my-project/my-project.component";
import { LeavesListComponent } from "./components/leaves/leaves-list/leaves-list.component";
import { AttendanceListComponent } from "./components/attendance/attendance-list/attendance-list.component";
import { EmployeeGuard } from "./guards/employee.guard";

export const routes: Routes = [
    {path : '', component : HomeComponent},
    {path : 'projects', component : ProjectListComponent, canActivate:[AdminGuard]},
    {path : 'project/add', component : ProjectAddComponent, canActivate:[AdminGuard]},
    {path : 'project/edit/:id', component : ProjectEditComponent, canActivate:[AdminGuard]},
    {path : 'leaves', component : LeavesListComponent},
    {path : 'attendances', component : AttendanceListComponent},
    {path : 'project', component : MyProjectComponent, canActivate:[EmployeeGuard]},
    {path : 'login', component : LoginComponent},
    {path : 'unauthorized', component : UnauthorizedComponent},
    {path : 'register', component : RegisterComponent},
    {path : '', redirectTo: '/projects', pathMatch: 'full'},
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule],
  })
  export class AppRoutingModule {}
  
