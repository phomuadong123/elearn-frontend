# E-Learning Frontend

Nền tảng học tập trực tuyến với công nghệ Angular, Three.js và AI tiên tiến.

## 🚀 Tính năng chính

- **Course Catalog**: Danh sách và tìm kiếm khóa học
- **Course Player**: Trình phát video với hỗ trợ 3D models
- **Quiz System**: Hệ thống quiz tương tác
- **3D Model Viewer**: Xem và tương tác với mô hình 3D
- **Authentication**: OAuth2/PKCE flow
- **Responsive Design**: Giao diện thích ứng mọi thiết bị

## 🛠️ Công nghệ sử dụng

- **Frontend**: Angular 17, TypeScript, SCSS
- **3D Graphics**: Three.js, Model Viewer
- **State Management**: NgRx (optional)
- **Authentication**: OAuth2/PKCE
- **Build Tool**: Angular CLI
- **Container**: Docker
- **CI/CD**: GitHub Actions

## 📁 Cấu trúc dự án

```
elearn-frontend/
├── src/
│   ├── app/
│   │   ├── components/          # Shared components
│   │   ├── pages/              # Page components
│   │   ├── services/           # Core services
│   │   ├── models/             # TypeScript interfaces
│   │   ├── guards/             # Route guards
│   │   ├── core/               # Core modules (auth, api)
│   │   ├── shared/             # Shared components
│   │   └── features/           # Feature modules
│   ├── environments/           # Environment configs
│   └── assets/                # Static assets
├── angular.json               # Angular configuration
├── package.json               # Dependencies
├── Dockerfile                 # Docker configuration
├── nginx.conf                 # Nginx configuration
└── .github/workflows/         # CI/CD workflows
```

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js 18+
- npm hoặc yarn
- Angular CLI

### Cài đặt dependencies
```bash
npm install
```

### Chạy development server
```bash
npm start
# hoặc
ng serve
```

### Build cho production
```bash
npm run build
# hoặc
ng build --configuration production
```

### Chạy tests
```bash
npm test
# hoặc
ng test
```

### Linting
```bash
npm run lint
# hoặc
ng lint
```

## 🐳 Docker

### Build Docker image
```bash
docker build -t elearn-frontend .
```

### Chạy container
```bash
docker run -p 80:80 elearn-frontend
```

### Docker Compose
```bash
docker-compose up -d
```

## 🔧 Cấu hình

### Environment Variables
Tạo file `.env` trong thư mục gốc:

```env
API_URL=http://localhost:3000/api
AUTH_CLIENT_ID=your-client-id
AUTH_DOMAIN=your-auth-domain
AUTH_REDIRECT_URI=http://localhost:4200/callback
```

### API Configuration
Cập nhật `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  authConfig: {
    clientId: 'your-client-id',
    domain: 'your-auth-domain',
    redirectUri: 'http://localhost:4200/callback',
    scope: 'openid profile email'
  }
};
```

## 📱 Components chính

### CourseCatalogComponent
- Hiển thị danh sách khóa học
- Tìm kiếm và lọc
- Responsive grid layout

### CoursePlayerComponent
- Trình phát video
- Danh sách bài học
- Theo dõi tiến độ

### QuizComponent
- Quiz tương tác
- Nhiều loại câu hỏi
- Timer và scoring

### ModelViewerComponent
- Xem mô hình 3D
- Controls và annotations
- Fullscreen support

## 🔐 Authentication

Hệ thống sử dụng OAuth2/PKCE flow:

1. **Login**: Người dùng đăng nhập qua OAuth2
2. **Callback**: Xử lý authorization code
3. **Token Exchange**: Đổi code lấy access token
4. **API Calls**: Sử dụng token cho API calls

## 🎨 Styling

- **SCSS**: Preprocessor CSS
- **Material Design**: Google Material Icons
- **Responsive**: Mobile-first approach
- **Theming**: CSS custom properties

## 🧪 Testing

```bash
# Unit tests
npm test

# E2E tests
npm run e2e

# Coverage report
npm run test -- --coverage
```

## 📦 Build và Deploy

### Production Build
```bash
ng build --configuration production
```

### Docker Build
```bash
docker build -t elearn-frontend:latest .
```

### Deploy với GitHub Actions
Push code lên branch `main` sẽ tự động trigger deployment pipeline.

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Tạo Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Support

- **Documentation**: [Wiki](https://github.com/your-repo/wiki)
- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-repo/discussions)

## 🗺️ Roadmap

- [ ] PWA Support
- [ ] Offline Mode
- [ ] Real-time Collaboration
- [ ] Advanced Analytics
- [ ] Multi-language Support
- [ ] Mobile App (Ionic)

---

Made with ❤️ by E-Learning Team