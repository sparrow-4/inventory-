import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule,FormBuilder,FormGroup,Validators,} from '@angular/forms';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {


  loginForm: FormGroup;
  showPassword = false;
  loading = false;
  loginError = false;

  constructor(

    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService,

  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onLogin(event: Event) {
    event.preventDefault();

    if (this.loginForm.valid) {
      
      const { email, password } = this.loginForm.value;

      const success = this.authService.login(email, password);

      if (success) {
        this.router.navigate(['/dashboard']);
      } else {
        this.loginError = true;
      }
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
