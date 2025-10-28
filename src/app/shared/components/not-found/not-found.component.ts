import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="not-found-container">
      <div class="not-found-content">
        <div class="error-code">404</div>
        <h1>Trang không tìm thấy</h1>
        <p>Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.</p>
        
        <div class="not-found-actions">
          <button class="btn-primary" routerLink="/courses">
            <i class="material-icons">home</i>
            Về trang chủ
          </button>
          <button class="btn-secondary" (click)="goBack()">
            <i class="material-icons">arrow_back</i>
            Quay lại
          </button>
        </div>

        <div class="helpful-links">
          <h3>Có thể bạn quan tâm:</h3>
          <ul>
            <li><a routerLink="/courses">Khóa học</a></li>
            <li><a routerLink="/help">Trung tâm trợ giúp</a></li>
            <li><a routerLink="/contact">Liên hệ hỗ trợ</a></li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found-container {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem;
    }

    .not-found-content {
      background: white;
      padding: 3rem;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      text-align: center;
      max-width: 500px;
      width: 100%;
    }

    .error-code {
      font-size: 6rem;
      font-weight: 700;
      color: #667eea;
      margin-bottom: 1rem;
      line-height: 1;
    }

    h1 {
      font-size: 2rem;
      color: #333;
      margin: 0 0 1rem 0;
    }

    p {
      color: #666;
      margin: 0 0 2rem 0;
      line-height: 1.6;
    }

    .not-found-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-bottom: 2rem;
    }

    .btn-primary,
    .btn-secondary {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-primary {
      background-color: #667eea;
      color: white;
    }

    .btn-primary:hover {
      background-color: #5a6fd8;
    }

    .btn-secondary {
      background-color: #f8f9fa;
      color: #666;
      border: 1px solid #e0e0e0;
    }

    .btn-secondary:hover {
      background-color: #e9ecef;
    }

    .helpful-links {
      border-top: 1px solid #eee;
      padding-top: 2rem;
    }

    .helpful-links h3 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1.1rem;
    }

    .helpful-links ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      justify-content: center;
      gap: 1.5rem;
    }

    .helpful-links a {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s;
    }

    .helpful-links a:hover {
      color: #5a6fd8;
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .not-found-container {
        padding: 1rem;
      }

      .not-found-content {
        padding: 2rem;
      }

      .error-code {
        font-size: 4rem;
      }

      h1 {
        font-size: 1.5rem;
      }

      .not-found-actions {
        flex-direction: column;
      }

      .helpful-links ul {
        flex-direction: column;
        gap: 0.5rem;
      }
    }
  `]
})
export class NotFoundComponent {
  goBack(): void {
    window.history.back();
  }
}
