import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { catchError, map, Observable, of, tap, throwError } from 'rxjs';
import { Login } from '../../Models/login.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5006/api/authapi';
  private user:any = null;
  public authStatusChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  
  constructor(private http: HttpClient) { }

  register(data:any): Observable<any>{
    return this.http.post(`${this.apiUrl}/register`, data, {withCredentials:true});
  }

  login(login:Login): Observable<any>{
    return this.http.post(`${this.apiUrl}/login`, login, {withCredentials:true}).pipe(
      map(response => {
        this.authStatusChanged.emit(true);
        return response;
      })
    );
  }

  logout(): Observable<any>{
    this.user = null;
    localStorage.removeItem('user');
    return this.http.post(`${this.apiUrl}/logout`, {}, {withCredentials:true}).pipe(
      map(response => {
        this.authStatusChanged.emit(false);
        return response;
      })
    );
  }

  getProfile(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/user`, { withCredentials: true }).pipe(
        tap(user => {
            localStorage.setItem('user', JSON.stringify(user));
        }),
        catchError(error => {
            console.error('Error fetching user profile', error);
            const cachedUser = localStorage.getItem('user');
            if (cachedUser) {
                return of(JSON.parse(cachedUser)); 
            } else {
                return throwError(() => new Error('User profile could not be fetched and no cached data available.'));
            }
        })
    );
}


  isLoggedIn(): Observable<boolean> {
    const isLoggedIn = !!localStorage.getItem('user');
    return of(isLoggedIn);
  }

}
