import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Course } from '../../models/course.model';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-course-catalog',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="catalog-container">
      <div class="catalog-header">
        <h1>Danh sách khóa học</h1>
        <div class="search-bar">
          <input
            type="text"
            placeholder="Tìm kiếm khóa học..."
            [(ngModel)]="searchTerm"
            (input)="onSearch()"
            class="search-input"
          >
          <i class="material-icons search-icon">search</i>
        </div>
      </div>

      <div class="filters">
        <select [(ngModel)]="selectedCategory" (change)="onFilterChange()" class="filter-select">
          <option value="">Tất cả danh mục</option>
          <option *ngFor="let category of categories" [value]="category">
            {{ category }}
          </option>
        </select>

        <select [(ngModel)]="selectedLevel" (change)="onFilterChange()" class="filter-select">
          <option value="">Tất cả cấp độ</option>
          <option value="beginner">Cơ bản</option>
          <option value="intermediate">Trung bình</option>
          <option value="advanced">Nâng cao</option>
        </select>

        <select [(ngModel)]="sortBy" (change)="onSortChange()" class="filter-select">
          <option value="newest">Mới nhất</option>
          <option value="popular">Phổ biến</option>
          <option value="rating">Đánh giá cao</option>
          <option value="price-low">Giá thấp</option>
          <option value="price-high">Giá cao</option>
        </select>
      </div>

      <div class="courses-grid" *ngIf="!isLoading; else loadingTemplate">
        <div *ngFor="let course of filteredCourses" class="course-card">
          <div class="course-thumbnail">
            <img [src]="course.thumbnail" [alt]="course.title" (error)="onImageError($event)">
            <div class="course-level">{{ getLevelText(course.level) }}</div>
          </div>
          
          <div class="course-content">
            <h3 class="course-title">{{ course.title }}</h3>
            <p class="course-description">{{ course.description }}</p>
            
            <div class="course-meta">
              <div class="instructor">
                <img [src]="course.instructor.avatar || '/assets/default-avatar.png'" 
                     [alt]="course.instructor.name" 
                     class="instructor-avatar">
                <span>{{ course.instructor.name }}</span>
              </div>
              
              <div class="course-stats">
                <div class="rating">
                  <i class="material-icons">star</i>
                  <span>{{ course.rating }}</span>
                </div>
                <div class="enrolled">
                  <i class="material-icons">people</i>
                  <span>{{ course.enrolledCount }}</span>
                </div>
                <div class="duration">
                  <i class="material-icons">schedule</i>
                  <span>{{ formatDuration(course.duration) }}</span>
                </div>
              </div>
            </div>

            <div class="course-footer">
              <div class="price">
                <span *ngIf="course.price > 0" class="price-value">{{ course.price | currency:'VND':'symbol':'1.0-0':'vi' }}</span>
                <span *ngIf="course.price === 0" class="free">Miễn phí</span>
              </div>
              <button 
                class="btn-enroll"
                [routerLink]="['/course', course.id]"
              >
                Xem khóa học
              </button>
            </div>
          </div>
        </div>
      </div>

      <ng-template #loadingTemplate>
        <div class="loading-container">
          <div class="spinner"></div>
          <p>Đang tải khóa học...</p>
        </div>
      </ng-template>

      <div *ngIf="filteredCourses.length === 0 && !isLoading" class="no-courses">
        <i class="material-icons">school</i>
        <h3>Không tìm thấy khóa học nào</h3>
        <p>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
      </div>
    </div>
  `,
  styles: [`
    .catalog-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1rem;
    }

    .catalog-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    h1 {
      color: #333;
      margin: 0;
    }

    .search-bar {
      position: relative;
      flex: 1;
      max-width: 400px;
    }

    .search-input {
      width: 100%;
      padding: 0.75rem 2.5rem 0.75rem 1rem;
      border: 1px solid #ddd;
      border-radius: 25px;
      font-size: 1rem;
      outline: none;
      transition: border-color 0.3s;
    }

    .search-input:focus {
      border-color: #667eea;
    }

    .search-icon {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #666;
    }

    .filters {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .filter-select {
      padding: 0.5rem 1rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      background: white;
      cursor: pointer;
    }

    .courses-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
    }

    .course-card {
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .course-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    }

    .course-thumbnail {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .course-thumbnail img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .course-level {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(0, 0, 0, 0.7);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.875rem;
    }

    .course-content {
      padding: 1.5rem;
    }

    .course-title {
      font-size: 1.25rem;
      font-weight: 600;
      margin: 0 0 0.5rem 0;
      color: #333;
      line-height: 1.4;
    }

    .course-description {
      color: #666;
      margin: 0 0 1rem 0;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .course-meta {
      margin-bottom: 1rem;
    }

    .instructor {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
    }

    .instructor-avatar {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      object-fit: cover;
    }

    .course-stats {
      display: flex;
      gap: 1rem;
      font-size: 0.875rem;
      color: #666;
    }

    .course-stats > div {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .course-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .price-value {
      font-size: 1.25rem;
      font-weight: 600;
      color: #e74c3c;
    }

    .free {
      font-size: 1.25rem;
      font-weight: 600;
      color: #27ae60;
    }

    .btn-enroll {
      background-color: #667eea;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background-color 0.3s;
    }

    .btn-enroll:hover {
      background-color: #5a6fd8;
    }

    .loading-container {
      text-align: center;
      padding: 4rem 0;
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

    .no-courses {
      text-align: center;
      padding: 4rem 0;
      color: #666;
    }

    .no-courses i {
      font-size: 4rem;
      margin-bottom: 1rem;
      color: #ddd;
    }

    @media (max-width: 768px) {
      .catalog-header {
        flex-direction: column;
        align-items: stretch;
      }

      .search-bar {
        max-width: none;
      }

      .courses-grid {
        grid-template-columns: 1fr;
      }

      .filters {
        flex-direction: column;
      }
    }
  `]
})
export class CourseCatalogComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  isLoading = true;
  searchTerm = '';
  selectedCategory = '';
  selectedLevel = '';
  sortBy = 'newest';
  categories: string[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.isLoading = true;
    this.apiService.get<Course[]>('/courses').subscribe({
      next: (courses) => {
        this.courses = courses;
        this.filteredCourses = [...courses];
        this.extractCategories();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
        this.isLoading = false;
      }
    });
  }

  onSearch(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  onSortChange(): void {
    this.applyFilters();
  }

  private applyFilters(): void {
    let filtered = [...this.courses];

    // Search filter
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term) ||
        course.instructor.name.toLowerCase().includes(term)
      );
    }

    // Category filter
    if (this.selectedCategory) {
      filtered = filtered.filter(course => course.category === this.selectedCategory);
    }

    // Level filter
    if (this.selectedLevel) {
      filtered = filtered.filter(course => course.level === this.selectedLevel);
    }

    // Sort
    switch (this.sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'popular':
        filtered.sort((a, b) => b.enrolledCount - a.enrolledCount);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
    }

    this.filteredCourses = filtered;
  }

  private extractCategories(): void {
    const categorySet = new Set(this.courses.map(course => course.category));
    this.categories = Array.from(categorySet).sort();
  }

  getLevelText(level: string): string {
    const levelMap: { [key: string]: string } = {
      'beginner': 'Cơ bản',
      'intermediate': 'Trung bình',
      'advanced': 'Nâng cao'
    };
    return levelMap[level] || level;
  }

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  }

  onImageError(event: any): void {
    event.target.src = '/assets/default-course.png';
  }
}
