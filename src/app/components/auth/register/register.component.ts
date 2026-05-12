import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder,private authService: AuthService,
    private router: Router) {this.registerForm = this.fb.group({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required),
      name: new FormControl('', Validators.required),
      phoneNumber: new FormControl('', Validators.required),
      role: new FormControl('', Validators.required)
    });}

  register(){
    if (this.registerForm.valid) {
      // const cred: Register = this.registerForm.value;
      // console.log(cred);
      this.authService.register(this.registerForm.value).subscribe(
        (response) => {
          console.log('register successfull:', response);
          this.router.navigate(['/login']);
        },
        (error) => {
          console.error('Error :', error);
        }
      );
    }
  }
}
