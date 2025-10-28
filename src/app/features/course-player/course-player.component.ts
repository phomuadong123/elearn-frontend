import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Course, Lesson } from '../../models/course.model';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-course-player',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="player-container" *ngIf="course && !isLoading">
      <div class="player-header">
        <button class="btn-back" (click)="goBack()">
          <i class="material-icons">arrow_back</i>
          Quay lại
        </button>
        <h1>{{ course.title }}</h1>
        <div class="course-progress">
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="progressPercentage"></div>
          </div>
          <span class="progress-text">{{ progressPercentage }}% hoàn thành</span>
        </div>
      </div>

      <div class="player-content">
        <div class="video-section">
          <div class="video-container" *ngIf="currentLesson?.type === 'video'">
            <video
              #videoPlayer
              [src]="currentLesson?.content?.videoUrl"
              controls
              (timeupdate)="onTimeUpdate($event)"
              (ended)="onVideoEnded()"
            >
              Trình duyệt của bạn không hỗ trợ video.
            </video>
          </div>

          <div class="quiz-container" *ngIf="currentLesson?.type === 'quiz'">
            <app-quiz-component
              [quizData]="currentLesson?.content?.quizData"
              (quizCompleted)="onQuizCompleted($event)"
            ></app-quiz-component>
          </div>

          <div class="model-container" *ngIf="currentLesson?.type === '3d-model'">
            <app-model-viewer
              [modelData]="currentLesson?.content?.modelData"
            ></app-model-viewer>
          </div>

          <div class="lesson-content" *ngIf="currentLesson?.type === 'assignment'">
            <h3>{{ currentLesson.title }}</h3>
            <div class="assignment-content" [innerHTML]="currentLesson.content?.assignmentData?.instructions"></div>
          </div>
        </div>

        <div class="sidebar">
          <div class="lesson-list">
            <h3>Danh sách bài học</h3>
            <div class="lesson-item"
                 *ngFor="let lesson of lessons; let i = index"
                 [class.active]="lesson.id === currentLesson?.id"
                 [class.completed]="isLessonCompleted(lesson.id)"
                 (click)="selectLesson(lesson)">
              <div class="lesson-number">{{ i + 1 }}</div>
              <div class="lesson-info">
                <div class="lesson-title">{{ lesson.title }}</div>
                <div class="lesson-meta">
                  <span class="lesson-type">{{ getLessonTypeText(lesson.type) }}</span>
                  <span class="lesson-duration">{{ formatDuration(lesson.duration) }}</span>
                </div>
              </div>
              <div class="lesson-status">
                <i class="material-icons" *ngIf="isLessonCompleted(lesson.id)">check_circle</i>
                <i class="material-icons" *ngIf="!isLessonCompleted(lesson.id)">radio_button_unchecked</i>
              </div>
            </div>
          </div>

          <div class="course-info">
            <h4>Thông tin khóa học</h4>
            <div class="info-item">
              <i class="material-icons">person</i>
              <span>{{ course.instructor.name }}</span>
            </div>
            <div class="info-item">
              <i class="material-icons">schedule</i>
              <span>{{ formatDuration(course.duration) }}</span>
            </div>
            <div class="info-item">
              <i class="material-icons">star</i>
              <span>{{ course.rating }} ({{ course.enrolledCount }} học viên)</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="loading-container" *ngIf="isLoading">
      <div class="spinner"></div>
      <p>Đang tải khóa học...</p>
    </div>

    <div class="error-container" *ngIf="error">
      <i class="material-icons">error</i>
      <h3>Lỗi tải khóa học</h3>
      <p>{{ error }}</p>
      <button class="btn-primary" (click)="goBack()">Quay lại</button>
    </div>
  `,
  styles: [`
    .player-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
      background: #f5f5f5;
    }

    .player-header {
      background: white;
      padding: 1rem 2rem;
      border-bottom: 1px solid #eee;
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .btn-back {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: none;
      border: none;
      color: #666;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 4px;
      transition: background-color 0.3s;
    }

    .btn-back:hover {
      background-color: #f0f0f0;
    }

    h1 {
      flex: 1;
      margin: 0;
      font-size: 1.5rem;
      color: #333;
    }

    .course-progress {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .progress-bar {
      width: 200px;
      height: 8px;
      background: #e0e0e0;
      border-radius: 4px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: #667eea;
      transition: width 0.3s;
    }

    .progress-text {
      font-size: 0.875rem;
      color: #666;
      white-space: nowrap;
    }

    .player-content {
      flex: 1;
      display: flex;
      overflow: hidden;
    }

    .video-section {
      flex: 1;
      background: #000;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .video-container {
      width: 100%;
      height: 100%;
      position: relative;
    }

    .video-container video {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .quiz-container,
    .model-container,
    .lesson-content {
      width: 100%;
      height: 100%;
      background: white;
      padding: 2rem;
      overflow-y: auto;
    }

    .sidebar {
      width: 350px;
      background: white;
      border-left: 1px solid #eee;
      display: flex;
      flex-direction: column;
    }

    .lesson-list {
      flex: 1;
      padding: 1rem;
      overflow-y: auto;
    }

    .lesson-list h3 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1.1rem;
    }

    .lesson-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem;
      border-radius: 6px;
      cursor: pointer;
      transition: background-color 0.3s;
      margin-bottom: 0.5rem;
    }

    .lesson-item:hover {
      background-color: #f8f9fa;
    }

    .lesson-item.active {
      background-color: #e3f2fd;
      border: 1px solid #2196f3;
    }

    .lesson-item.completed {
      opacity: 0.8;
    }

    .lesson-number {
      width: 32px;
      height: 32px;
      background: #667eea;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.875rem;
      font-weight: 600;
    }

    .lesson-item.completed .lesson-number {
      background: #27ae60;
    }

    .lesson-info {
      flex: 1;
    }

    .lesson-title {
      font-weight: 500;
      color: #333;
      margin-bottom: 0.25rem;
    }

    .lesson-meta {
      display: flex;
      gap: 1rem;
      font-size: 0.75rem;
      color: #666;
    }

    .lesson-status {
      color: #27ae60;
    }

    .course-info {
      padding: 1rem;
      border-top: 1px solid #eee;
    }

    .course-info h4 {
      margin: 0 0 1rem 0;
      color: #333;
    }

    .info-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
      font-size: 0.875rem;
      color: #666;
    }

    .info-item i {
      font-size: 1rem;
    }

    .loading-container,
    .error-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100vh;
      text-align: center;
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #667eea;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 1rem;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .error-container i {
      font-size: 4rem;
      color: #e74c3c;
      margin-bottom: 1rem;
    }

    @media (max-width: 768px) {
      .player-content {
        flex-direction: column;
      }

      .sidebar {
        width: 100%;
        height: 300px;
      }

      .player-header {
        padding: 1rem;
        flex-wrap: wrap;
      }

      h1 {
        font-size: 1.25rem;
      }

      .progress-bar {
        width: 150px;
      }
    }
  `]
})
export class CoursePlayerComponent implements OnInit {
  course: Course | null = null;
  lessons: Lesson[] = [];
  currentLesson: Lesson | null = null;
  isLoading = true;
  error: string | null = null;
  progressPercentage = 0;
  completedLessons: Set<string> = new Set();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const courseId = params['id'];
      if (courseId) {
        this.loadCourse(courseId);
      }
    });
  }

  loadCourse(courseId: string): void {
    this.isLoading = true;
    this.error = null;

    // Load course details
    this.apiService.get<Course>(`/courses/${courseId}`).subscribe({
      next: (course) => {
        this.course = course;
        this.loadLessons(courseId);
      },
      error: (error) => {
        this.error = 'Không thể tải thông tin khóa học';
        this.isLoading = false;
      }
    });
  }

  loadLessons(courseId: string): void {
    this.apiService.get<Lesson[]>(`/courses/${courseId}/lessons`).subscribe({
      next: (lessons) => {
        this.lessons = lessons.sort((a, b) => a.order - b.order);
        if (this.lessons.length > 0) {
          this.currentLesson = this.lessons[0];
        }
        this.loadProgress(courseId);
        this.isLoading = false;
      },
      error: (error) => {
        this.error = 'Không thể tải danh sách bài học';
        this.isLoading = false;
      }
    });
  }

  loadProgress(courseId: string): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.apiService.get<any>(`/enrollments/${user.id}/${courseId}/progress`).subscribe({
        next: (progress) => {
          this.completedLessons = new Set(progress.completedLessons);
          this.calculateProgress();
        },
        error: (error) => {
          console.error('Error loading progress:', error);
        }
      });
    }
  }

  selectLesson(lesson: Lesson): void {
    this.currentLesson = lesson;
  }

  onTimeUpdate(event: any): void {
    // Track video progress
    const video = event.target;
    const progress = (video.currentTime / video.duration) * 100;
    
    if (progress > 80 && this.currentLesson) {
      this.markLessonCompleted(this.currentLesson.id);
    }
  }

  onVideoEnded(): void {
    if (this.currentLesson) {
      this.markLessonCompleted(this.currentLesson.id);
      this.moveToNextLesson();
    }
  }

  onQuizCompleted(score: number): void {
    if (this.currentLesson) {
      this.markLessonCompleted(this.currentLesson.id);
      this.moveToNextLesson();
    }
  }

  private markLessonCompleted(lessonId: string): void {
    if (!this.completedLessons.has(lessonId)) {
      this.completedLessons.add(lessonId);
      this.calculateProgress();
      this.saveProgress();
    }
  }

  private moveToNextLesson(): void {
    if (!this.currentLesson) return;

    const currentIndex = this.lessons.findIndex(l => l.id === this.currentLesson!.id);
    if (currentIndex < this.lessons.length - 1) {
      this.currentLesson = this.lessons[currentIndex + 1];
    }
  }

  private calculateProgress(): void {
    if (this.lessons.length === 0) {
      this.progressPercentage = 0;
      return;
    }

    this.progressPercentage = Math.round((this.completedLessons.size / this.lessons.length) * 100);
  }

  private saveProgress(): void {
    const user = this.authService.getCurrentUser();
    if (user && this.course) {
      const progress = {
        completedLessons: Array.from(this.completedLessons),
        progressPercentage: this.progressPercentage
      };

      this.apiService.put(`/enrollments/${user.id}/${this.course.id}/progress`, progress).subscribe({
        error: (error) => {
          console.error('Error saving progress:', error);
        }
      });
    }
  }

  isLessonCompleted(lessonId: string): boolean {
    return this.completedLessons.has(lessonId);
  }

  getLessonTypeText(type: string): string {
    const typeMap: { [key: string]: string } = {
      'video': 'Video',
      'quiz': 'Quiz',
      'assignment': 'Bài tập',
      '3d-model': '3D Model'
    };
    return typeMap[type] || type;
  }

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  }

  goBack(): void {
    this.router.navigate(['/courses']);
  }
}
