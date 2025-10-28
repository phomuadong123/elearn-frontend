import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-callback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="callback-container">
      <div class="callback-card">
        <div class="spinner"></div>
        <h3>Đang xử lý đăng nhập...</h3>
        <p>Vui lòng đợi trong giây lát</p>
      </div>
    </div>
  `,
  styles: [`
    .callback-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .callback-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      text-align: center;
      max-width: 400px;
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #667eea;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    h3 {
      color: #333;
      margin-bottom: 0.5rem;
    }

    p {
      color: #666;
      margin: 0;
    }
  `]
})
export class CallbackComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.handleOAuthCallback();
  }

  private handleOAuthCallback(): void {
    this.route.queryParams.subscribe(params => {
      const code = params['code'];
      const state = params['state'];
      const error = params['error'];

      if (error) {
        console.error('OAuth error:', error);
        this.router.navigate(['/auth/login']);
        return;
      }

      if (code) {
        this.exchangeCodeForToken(code);
      } else {
        this.router.navigate(['/auth/login']);
      }
    });
  }

  private exchangeCodeForToken(code: string): void {
    const codeVerifier = sessionStorage.getItem('code_verifier');
    
    if (!codeVerifier) {
      console.error('No code verifier found');
      this.router.navigate(['/auth/login']);
      return;
    }

    // Exchange authorization code for tokens
    this.authService.exchangeCodeForToken(code, codeVerifier).subscribe({
      next: () => {
        sessionStorage.removeItem('code_verifier');
        this.router.navigate(['/courses']);
      },
      error: (error) => {
        console.error('Token exchange error:', error);
        sessionStorage.removeItem('code_verifier');
        this.router.navigate(['/auth/login']);
      }
    });
  }
}
