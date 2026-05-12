import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { Login } from '../../../Models/login.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder,private authService: AuthService,
    private router: Router) {this.loginForm = this.fb.group({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required)
    });}

  login(){
    if (this.loginForm.valid) {
      const cred: Login = this.loginForm.value;
      console.log(cred);
      this.authService.login(cred).subscribe(
        (response) => {
          console.log('login successfull:', response);
          this.router.navigate(['/']);
        },
        (error) => {
          console.error('Error :', error);
        }
      );
    }
  }
}
