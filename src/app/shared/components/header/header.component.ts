import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <div class="header-container">
        <div class="header-left">
          <a routerLink="/" class="logo">
            <i class="material-icons">school</i>
            <span>E-Learning</span>
          </a>
          
          <nav class="main-nav">
            <a routerLink="/courses" routerLinkActive="active">Khóa học</a>
            <a routerLink="/instructor" routerLinkActive="active" *ngIf="isInstructor">Giảng dạy</a>
            <a routerLink="/admin" routerLinkActive="active" *ngIf="isAdmin">Quản trị</a>
          </nav>
        </div>

        <div class="header-right">
          <div class="search-box">
            <input type="text" placeholder="Tìm kiếm..." [(ngModel)]="searchQuery" (keyup.enter)="onSearch()">
            <i class="material-icons">search</i>
          </div>

          <div class="user-menu" *ngIf="currentUser; else loginButtons">
            <div class="user-info" (click)="toggleUserMenu()">
              <img [src]="currentUser.avatar || '/assets/default-avatar.png'" 
                   [alt]="currentUser.name" 
                   class="user-avatar">
              <span class="user-name">{{ currentUser.name }}</span>
              <i class="material-icons">arrow_drop_down</i>
            </div>
            
            <div class="user-dropdown" [class.show]="showUserMenu">
              <a routerLink="/profile" (click)="closeUserMenu()">
                <i class="material-icons">person</i>
                Hồ sơ
              </a>
              <a routerLink="/my-courses" (click)="closeUserMenu()">
                <i class="material-icons">book</i>
                Khóa học của tôi
              </a>
              <a routerLink="/settings" (click)="closeUserMenu()">
                <i class="material-icons">settings</i>
                Cài đặt
              </a>
              <hr>
              <a (click)="logout()">
                <i class="material-icons">logout</i>
                Đăng xuất
              </a>
            </div>
          </div>

          <ng-template #loginButtons>
            <div class="auth-buttons">
              <a routerLink="/auth/login" class="btn-login">Đăng nhập</a>
              <a routerLink="/auth/register" class="btn-register">Đăng ký</a>
            </div>
          </ng-template>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: #333;
      font-weight: 600;
      font-size: 1.25rem;
    }

    .logo i {
      color: #667eea;
      font-size: 1.5rem;
    }

    .main-nav {
      display: flex;
      gap: 1.5rem;
    }

    .main-nav a {
      text-decoration: none;
      color: #666;
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: all 0.3s;
    }

    .main-nav a:hover,
    .main-nav a.active {
      color: #667eea;
      background-color: #f8f9fa;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .search-box {
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-box input {
      padding: 0.5rem 2.5rem 0.5rem 1rem;
      border: 1px solid #ddd;
      border-radius: 20px;
      width: 250px;
      font-size: 0.875rem;
      outline: none;
      transition: border-color 0.3s;
    }

    .search-box input:focus {
      border-color: #667eea;
    }

    .search-box i {
      position: absolute;
      right: 1rem;
      color: #666;
      font-size: 1.25rem;
    }

    .user-menu {
      position: relative;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 4px;
      transition: background-color 0.3s;
    }

    .user-info:hover {
      background-color: #f8f9fa;
    }

    .user-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
    }

    .user-name {
      font-weight: 500;
      color: #333;
    }

    .user-dropdown {
      position: absolute;
      top: 100%;
      right: 0;
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      min-width: 200px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      transition: all 0.3s;
    }

    .user-dropdown.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .user-dropdown a {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      text-decoration: none;
      color: #333;
      transition: background-color 0.3s;
    }

    .user-dropdown a:hover {
      background-color: #f8f9fa;
    }

    .user-dropdown hr {
      margin: 0.5rem 0;
      border: none;
      border-top: 1px solid #e0e0e0;
    }

    .auth-buttons {
      display: flex;
      gap: 0.5rem;
    }

    .btn-login,
    .btn-register {
      padding: 0.5rem 1rem;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s;
    }

    .btn-login {
      color: #667eea;
      border: 1px solid #667eea;
    }

    .btn-login:hover {
      background-color: #667eea;
      color: white;
    }

    .btn-register {
      background-color: #667eea;
      color: white;
    }

    .btn-register:hover {
      background-color: #5a6fd8;
    }

    @media (max-width: 768px) {
      .header-container {
        padding: 0 0.5rem;
      }

      .header-left {
        gap: 1rem;
      }

      .main-nav {
        display: none;
      }

      .search-box input {
        width: 150px;
      }

      .user-name {
        display: none;
      }
    }
  `]
})
export class HeaderComponent {
  currentUser = this.authService.getCurrentUser();
  searchQuery = '';
  showUserMenu = false;

  constructor(private authService: AuthService) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  get isInstructor(): boolean {
    return this.currentUser?.role === 'instructor' || this.currentUser?.role === 'admin';
  }

  get isAdmin(): boolean {
    return this.currentUser?.role === 'admin';
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      // Navigate to search results
      console.log('Searching for:', this.searchQuery);
    }
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }

  closeUserMenu(): void {
    this.showUserMenu = false;
  }

  logout(): void {
    this.authService.logout();
    this.closeUserMenu();
  }
}
