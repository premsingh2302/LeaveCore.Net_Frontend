
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { LogoutComponent } from './components/auth/logout/logout.component';
import { AuthService } from './services/auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, HttpClientModule,LogoutComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ALMS_Frontend';
  isLoggedIn = false;
  roles = null;
  userName: string | null = null;
  constructor(private authService:AuthService, private router:Router){}

  ngOnInit():void{
    this.authService.isLoggedIn().subscribe((loggedIn) =>{
      this.isLoggedIn = loggedIn;
      if(loggedIn){
        this.loadUserProfile(); 
      }
    });

    this.authService.authStatusChanged.subscribe((status: boolean) =>{
      this.isLoggedIn = status;
      if(status){
        this.loadUserProfile();
      }else{
        this.userName = null;
      }
    });
  }


  loadUserProfile():void{
    this.authService.getProfile().subscribe((profile) =>{
      console.log(profile);
      this.userName = profile.name;
      this.roles = profile.role;
    })
  }

  logout(){
    this.authService.logout().subscribe(
      res => console.log('logged out', res),
      err => console.error('error', err)
    )
    this.isLoggedIn = false;
    this.userName = null;
    this.router.navigate(['/login']);
  }
}
