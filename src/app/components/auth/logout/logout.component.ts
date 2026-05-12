import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent {
  constructor(private authService:AuthService){}

  logout(){
    this.authService.logout().subscribe(
      res => console.log('logged out', res),
      err => console.error('error', err)
    )
  }
}
