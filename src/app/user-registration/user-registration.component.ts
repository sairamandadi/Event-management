import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.css']
})
export class UserRegistrationComponent {
  isLoginMode = false;
  isForgotMode = false;
  user = { name: '', email: '', password: '' };
  loginData = { email: '', password: '' };
  forgotEmail = '';
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router) {}

  register() {
    this.clearMessages();
    
    if (!this.user.name || !this.user.email || !this.user.password) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    const users = this.getUsers();
    
    if (users.find((u: any) => u.email === this.user.email)) {
      this.errorMessage = 'Email already registered. Please login.';
      return;
    }

    users.push({ ...this.user });
    localStorage.setItem('tillyUsers', JSON.stringify(users));

    this.successMessage = `Welcome ${this.user.name}! Registration successful. Please login.`;
    this.user = { name: '', email: '', password: '' };
    
    setTimeout(() => {
      this.isLoginMode = true;
      this.successMessage = '';
    }, 2000);
  }

  login() {
    this.clearMessages();
    
    if (!this.loginData.email || !this.loginData.password) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    const users = this.getUsers();
    const user = users.find(
      (u: any) => u.email === this.loginData.email && u.password === this.loginData.password
    );

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.successMessage = `Welcome back, ${user.name}!`;
      
      setTimeout(() => {
        this.router.navigate(['/events']);
      }, 1000);
    } else {
      this.errorMessage = 'Invalid email or password';
    }
  }

  showForgotPassword() {
    this.isForgotMode = true;
    this.clearMessages();
  }

  resetPassword() {
    this.clearMessages();
    
    if (!this.forgotEmail) {
      this.errorMessage = 'Please enter your email';
      return;
    }

    const users = this.getUsers();
    const user = users.find((u: any) => u.email === this.forgotEmail);

    if (user) {
      this.successMessage = `Password reset link sent to ${this.forgotEmail}. Check your email!`;
      this.forgotEmail = '';
      
      setTimeout(() => {
        this.backToLogin();
      }, 3000);
    } else {
      this.errorMessage = 'Email not found. Please register first.';
    }
  }

  backToLogin() {
    this.isForgotMode = false;
    this.isLoginMode = true;
    this.forgotEmail = '';
    this.clearMessages();
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.clearMessages();
  }

  private clearMessages() {
    this.errorMessage = '';
    this.successMessage = '';
  }

  private getUsers(): any[] {
    const stored = localStorage.getItem('tillyUsers');
    return stored ? JSON.parse(stored) : [];
  }
}
