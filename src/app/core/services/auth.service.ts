import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private key = 'isLoggedIn';

  constructor() {}


  login(email: string, password: string): boolean {
    if (email === 'thoyyibcherur@gmail.com' && password === '123456') {
      localStorage.setItem(this.key, 'true');
      return true;
    }
    return false;
  }

  
  isLoggedIn(): boolean {
    return localStorage.getItem(this.key) === 'true';
  }


  logout(): void {
  
  localStorage.removeItem(this.key);
}
};