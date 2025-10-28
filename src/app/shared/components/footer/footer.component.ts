import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-content">
          <div class="footer-section">
            <h4>E-Learning Platform</h4>
            <p>Nền tảng học tập trực tuyến hàng đầu với công nghệ 3D và AI tiên tiến.</p>
            <div class="social-links">
              <a href="#" class="social-link">
                <i class="material-icons">facebook</i>
              </a>
              <a href="#" class="social-link">
                <i class="material-icons">twitter</i>
              </a>
              <a href="#" class="social-link">
                <i class="material-icons">linkedin</i>
              </a>
              <a href="#" class="social-link">
                <i class="material-icons">youtube</i>
              </a>
            </div>
          </div>

          <div class="footer-section">
            <h5>Khóa học</h5>
            <ul>
              <li><a routerLink="/courses">Tất cả khóa học</a></li>
              <li><a routerLink="/courses?category=programming">Lập trình</a></li>
              <li><a routerLink="/courses?category=design">Thiết kế</a></li>
              <li><a routerLink="/courses?category=business">Kinh doanh</a></li>
              <li><a routerLink="/courses?category=marketing">Marketing</a></li>
            </ul>
          </div>

          <div class="footer-section">
            <h5>Hỗ trợ</h5>
            <ul>
              <li><a routerLink="/help">Trung tâm trợ giúp</a></li>
              <li><a routerLink="/contact">Liên hệ</a></li>
              <li><a routerLink="/faq">Câu hỏi thường gặp</a></li>
              <li><a routerLink="/community">Cộng đồng</a></li>
            </ul>
          </div>

          <div class="footer-section">
            <h5>Công ty</h5>
            <ul>
              <li><a routerLink="/about">Về chúng tôi</a></li>
              <li><a routerLink="/careers">Tuyển dụng</a></li>
              <li><a routerLink="/press">Báo chí</a></li>
              <li><a routerLink="/partners">Đối tác</a></li>
            </ul>
          </div>

          <div class="footer-section">
            <h5>Pháp lý</h5>
            <ul>
              <li><a routerLink="/privacy">Chính sách bảo mật</a></li>
              <li><a routerLink="/terms">Điều khoản sử dụng</a></li>
              <li><a routerLink="/cookies">Chính sách cookie</a></li>
              <li><a routerLink="/accessibility">Khả năng tiếp cận</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="footer-bottom-content">
            <p>&copy; 2024 E-Learning Platform. Tất cả quyền được bảo lưu.</p>
            <div class="footer-links">
              <a routerLink="/sitemap">Sơ đồ trang</a>
              <a routerLink="/rss">RSS</a>
              <a routerLink="/api">API</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #2c3e50;
      color: white;
      margin-top: auto;
    }

    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .footer-content {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
      gap: 2rem;
      padding: 3rem 0 2rem 0;
    }

    .footer-section h4 {
      margin: 0 0 1rem 0;
      color: #ecf0f1;
      font-size: 1.25rem;
    }

    .footer-section h5 {
      margin: 0 0 1rem 0;
      color: #ecf0f1;
      font-size: 1rem;
      font-weight: 600;
    }

    .footer-section p {
      margin: 0 0 1.5rem 0;
      color: #bdc3c7;
      line-height: 1.6;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-section li {
      margin-bottom: 0.5rem;
    }

    .footer-section a {
      color: #bdc3c7;
      text-decoration: none;
      transition: color 0.3s;
    }

    .footer-section a:hover {
      color: #3498db;
    }

    .social-links {
      display: flex;
      gap: 1rem;
    }

    .social-link {
      width: 40px;
      height: 40px;
      background: #34495e;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s;
    }

    .social-link:hover {
      background: #3498db;
      transform: translateY(-2px);
    }

    .footer-bottom {
      border-top: 1px solid #34495e;
      padding: 1.5rem 0;
    }

    .footer-bottom-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .footer-bottom p {
      margin: 0;
      color: #95a5a6;
      font-size: 0.875rem;
    }

    .footer-links {
      display: flex;
      gap: 1.5rem;
    }

    .footer-links a {
      color: #95a5a6;
      text-decoration: none;
      font-size: 0.875rem;
      transition: color 0.3s;
    }

    .footer-links a:hover {
      color: #3498db;
    }

    @media (max-width: 768px) {
      .footer-content {
        grid-template-columns: 1fr;
        gap: 2rem;
        padding: 2rem 0 1rem 0;
      }

      .footer-bottom-content {
        flex-direction: column;
        text-align: center;
      }

      .footer-links {
        justify-content: center;
      }
    }
  `]
})
export class FooterComponent {}
