import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuizData, Question } from '../../models/course.model';

@Component({
  selector: 'app-quiz-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="quiz-container" *ngIf="quizData">
      <div class="quiz-header">
        <h2>{{ quizData.title || 'Quiz' }}</h2>
        <div class="quiz-timer" *ngIf="timeLimit && timeRemaining > 0">
          <i class="material-icons">timer</i>
          <span>{{ formatTime(timeRemaining) }}</span>
        </div>
      </div>

      <div class="quiz-progress">
        <div class="progress-bar">
          <div class="progress-fill" [style.width.%]="progressPercentage"></div>
        </div>
        <span class="progress-text">Câu {{ currentQuestionIndex + 1 }} / {{ quizData.questions.length }}</span>
      </div>

      <div class="question-container" *ngIf="currentQuestion">
        <div class="question-header">
          <h3>{{ currentQuestion.text }}</h3>
          <div class="question-points">{{ currentQuestion.points }} điểm</div>
        </div>

        <div class="question-content">
          <!-- Multiple Choice -->
          <div *ngIf="currentQuestion.type === 'multiple-choice'" class="multiple-choice">
            <div class="option" 
                 *ngFor="let option of currentQuestion.options; let i = index"
                 [class.selected]="selectedAnswer === option"
                 (click)="selectAnswer(option)">
              <div class="option-letter">{{ getOptionLetter(i) }}</div>
              <div class="option-text">{{ option }}</div>
            </div>
          </div>

          <!-- True/False -->
          <div *ngIf="currentQuestion.type === 'true-false'" class="true-false">
            <div class="option"
                 [class.selected]="selectedAnswer === 'true'"
                 (click)="selectAnswer('true')">
              <div class="option-letter">A</div>
              <div class="option-text">Đúng</div>
            </div>
            <div class="option"
                 [class.selected]="selectedAnswer === 'false'"
                 (click)="selectAnswer('false')">
              <div class="option-letter">B</div>
              <div class="option-text">Sai</div>
            </div>
          </div>

          <!-- Fill in the blank -->
          <div *ngIf="currentQuestion.type === 'fill-in-blank'" class="fill-blank">
            <textarea
              [(ngModel)]="selectedAnswer"
              placeholder="Nhập câu trả lời của bạn..."
              class="answer-input"
              rows="3"
            ></textarea>
          </div>
        </div>

        <div class="question-actions">
          <button 
            class="btn-secondary"
            (click)="previousQuestion()"
            [disabled]="currentQuestionIndex === 0">
            <i class="material-icons">arrow_back</i>
            Câu trước
          </button>
          
          <button 
            class="btn-primary"
            (click)="nextQuestion()"
            [disabled]="!selectedAnswer">
            {{ isLastQuestion ? 'Hoàn thành' : 'Câu tiếp theo' }}
            <i class="material-icons">arrow_forward</i>
          </button>
        </div>
      </div>

      <div class="quiz-results" *ngIf="showResults">
        <div class="results-header">
          <h2>Kết quả Quiz</h2>
          <div class="score">{{ score }} / {{ totalPoints }} điểm</div>
          <div class="percentage">{{ scorePercentage }}%</div>
        </div>

        <div class="results-details">
          <div class="result-item">
            <i class="material-icons">check_circle</i>
            <span>{{ correctAnswers }} câu đúng</span>
          </div>
          <div class="result-item">
            <i class="material-icons">cancel</i>
            <span>{{ incorrectAnswers }} câu sai</span>
          </div>
          <div class="result-item">
            <i class="material-icons">schedule</i>
            <span>{{ formatTime(timeSpent) }}</span>
          </div>
        </div>

        <div class="results-actions">
          <button class="btn-secondary" (click)="reviewAnswers()">
            <i class="material-icons">visibility</i>
            Xem lại đáp án
          </button>
          <button class="btn-primary" (click)="finishQuiz()">
            <i class="material-icons">done</i>
            Hoàn thành
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .quiz-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .quiz-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #eee;
    }

    h2 {
      margin: 0;
      color: #333;
    }

    .quiz-timer {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #e74c3c;
      font-weight: 600;
    }

    .quiz-progress {
      margin-bottom: 2rem;
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background: #e0e0e0;
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 0.5rem;
    }

    .progress-fill {
      height: 100%;
      background: #667eea;
      transition: width 0.3s;
    }

    .progress-text {
      font-size: 0.875rem;
      color: #666;
    }

    .question-container {
      margin-bottom: 2rem;
    }

    .question-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .question-header h3 {
      margin: 0;
      color: #333;
      line-height: 1.4;
    }

    .question-points {
      background: #667eea;
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.875rem;
      font-weight: 600;
    }

    .question-content {
      margin-bottom: 2rem;
    }

    .multiple-choice,
    .true-false {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .option {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .option:hover {
      border-color: #667eea;
      background-color: #f8f9fa;
    }

    .option.selected {
      border-color: #667eea;
      background-color: #e3f2fd;
    }

    .option-letter {
      width: 32px;
      height: 32px;
      background: #667eea;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .option.selected .option-letter {
      background: #1976d2;
    }

    .option-text {
      flex: 1;
      font-size: 1rem;
      color: #333;
    }

    .fill-blank {
      margin-top: 1rem;
    }

    .answer-input {
      width: 100%;
      padding: 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      resize: vertical;
      min-height: 100px;
    }

    .answer-input:focus {
      outline: none;
      border-color: #667eea;
    }

    .question-actions {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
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

    .btn-primary:hover:not(:disabled) {
      background-color: #5a6fd8;
    }

    .btn-secondary {
      background-color: #f8f9fa;
      color: #666;
      border: 1px solid #e0e0e0;
    }

    .btn-secondary:hover:not(:disabled) {
      background-color: #e9ecef;
    }

    .btn-primary:disabled,
    .btn-secondary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .quiz-results {
      text-align: center;
    }

    .results-header h2 {
      margin-bottom: 1rem;
      color: #333;
    }

    .score {
      font-size: 2rem;
      font-weight: 700;
      color: #667eea;
      margin-bottom: 0.5rem;
    }

    .percentage {
      font-size: 1.25rem;
      color: #666;
      margin-bottom: 2rem;
    }

    .results-details {
      display: flex;
      justify-content: center;
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .result-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #666;
    }

    .result-item i {
      font-size: 1.25rem;
    }

    .results-actions {
      display: flex;
      justify-content: center;
      gap: 1rem;
    }

    @media (max-width: 768px) {
      .quiz-container {
        padding: 1rem;
      }

      .question-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }

      .question-actions {
        flex-direction: column;
      }

      .results-details {
        flex-direction: column;
        gap: 1rem;
      }

      .results-actions {
        flex-direction: column;
      }
    }
  `]
})
export class QuizComponent implements OnInit {
  @Input() quizData!: QuizData;
  @Output() quizCompleted = new EventEmitter<number>();

  currentQuestionIndex = 0;
  selectedAnswer: string = '';
  answers: { [key: string]: string } = {};
  showResults = false;
  score = 0;
  totalPoints = 0;
  correctAnswers = 0;
  incorrectAnswers = 0;
  timeSpent = 0;
  timeRemaining = 0;
  timeLimit = 0;
  startTime = 0;

  get currentQuestion(): Question | null {
    return this.quizData?.questions[this.currentQuestionIndex] || null;
  }

  get isLastQuestion(): boolean {
    return this.currentQuestionIndex === this.quizData.questions.length - 1;
  }

  get progressPercentage(): number {
    return ((this.currentQuestionIndex + 1) / this.quizData.questions.length) * 100;
  }

  get scorePercentage(): number {
    return this.totalPoints > 0 ? Math.round((this.score / this.totalPoints) * 100) : 0;
  }

  ngOnInit(): void {
    this.timeLimit = this.quizData.timeLimit || 0;
    this.timeRemaining = this.timeLimit * 60; // Convert to seconds
    this.startTime = Date.now();
    
    if (this.timeLimit > 0) {
      this.startTimer();
    }

    // Load saved answer if exists
    if (this.answers[this.currentQuestionIndex.toString()]) {
      this.selectedAnswer = this.answers[this.currentQuestionIndex.toString()];
    }
  }

  selectAnswer(answer: string): void {
    this.selectedAnswer = answer;
  }

  nextQuestion(): void {
    // Save current answer
    this.answers[this.currentQuestionIndex.toString()] = this.selectedAnswer;

    if (this.isLastQuestion) {
      this.calculateResults();
    } else {
      this.currentQuestionIndex++;
      this.selectedAnswer = this.answers[this.currentQuestionIndex.toString()] || '';
    }
  }

  previousQuestion(): void {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      this.selectedAnswer = this.answers[this.currentQuestionIndex.toString()] || '';
    }
  }

  private calculateResults(): void {
    this.timeSpent = Math.floor((Date.now() - this.startTime) / 1000);
    
    this.quizData.questions.forEach((question, index) => {
      const userAnswer = this.answers[index.toString()];
      const correctAnswer = question.correctAnswer;
      
      this.totalPoints += question.points;
      
      if (this.isAnswerCorrect(userAnswer, correctAnswer)) {
        this.score += question.points;
        this.correctAnswers++;
      } else {
        this.incorrectAnswers++;
      }
    });

    this.showResults = true;
  }

  private isAnswerCorrect(userAnswer: string, correctAnswer: string | string[]): boolean {
    if (Array.isArray(correctAnswer)) {
      return correctAnswer.includes(userAnswer);
    }
    return userAnswer === correctAnswer;
  }

  private startTimer(): void {
    const timer = setInterval(() => {
      this.timeRemaining--;
      
      if (this.timeRemaining <= 0) {
        clearInterval(timer);
        this.calculateResults();
      }
    }, 1000);
  }

  private formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  reviewAnswers(): void {
    // Implement review functionality
    this.showResults = false;
    this.currentQuestionIndex = 0;
    this.selectedAnswer = this.answers['0'] || '';
  }

  finishQuiz(): void {
    this.quizCompleted.emit(this.scorePercentage);
  }

  getOptionLetter(index: number): string {
    return String.fromCharCode(65 + index); // A, B, C, D...
  }
}
