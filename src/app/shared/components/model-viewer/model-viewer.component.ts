import { Component, Input, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModelData } from '../../models/course.model';

declare global {
  interface Window {
    THREE: any;
  }
}

@Component({
  selector: 'app-model-viewer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="model-viewer-container">
      <div class="model-controls">
        <div class="control-group">
          <button class="control-btn" (click)="resetCamera()" title="Reset Camera">
            <i class="material-icons">center_focus_strong</i>
          </button>
          <button class="control-btn" (click)="toggleWireframe()" title="Toggle Wireframe">
            <i class="material-icons">grid_on</i>
          </button>
          <button class="control-btn" (click)="toggleFullscreen()" title="Fullscreen">
            <i class="material-icons">fullscreen</i>
          </button>
        </div>
        
        <div class="model-info" *ngIf="modelData">
          <span class="model-format">{{ modelData.format.toUpperCase() }}</span>
          <span class="model-size" *ngIf="modelSize">{{ modelSize }}</span>
        </div>
      </div>

      <div class="model-container" #modelContainer>
        <canvas #modelCanvas></canvas>
        
        <div class="loading-overlay" *ngIf="isLoading">
          <div class="spinner"></div>
          <p>Đang tải mô hình 3D...</p>
        </div>

        <div class="error-overlay" *ngIf="error">
          <i class="material-icons">error</i>
          <h3>Lỗi tải mô hình</h3>
          <p>{{ error }}</p>
          <button class="btn-primary" (click)="retryLoad()">Thử lại</button>
        </div>
      </div>

      <div class="model-annotations" *ngIf="annotations.length > 0">
        <h4>Chú thích</h4>
        <div class="annotation-list">
          <div *ngFor="let annotation of annotations" 
               class="annotation-item"
               (click)="highlightAnnotation(annotation)">
            <i class="material-icons">{{ annotation.icon }}</i>
            <span>{{ annotation.text }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .model-viewer-container {
      width: 100%;
      height: 100%;
      position: relative;
      background: #f5f5f5;
      border-radius: 8px;
      overflow: hidden;
    }

    .model-controls {
      position: absolute;
      top: 1rem;
      left: 1rem;
      right: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 10;
    }

    .control-group {
      display: flex;
      gap: 0.5rem;
    }

    .control-btn {
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.9);
      border: none;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .control-btn:hover {
      background: white;
      transform: scale(1.05);
    }

    .model-info {
      display: flex;
      gap: 1rem;
      background: rgba(255, 255, 255, 0.9);
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.875rem;
      color: #666;
    }

    .model-container {
      width: 100%;
      height: 100%;
      position: relative;
    }

    canvas {
      width: 100%;
      height: 100%;
      display: block;
    }

    .loading-overlay,
    .error-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.95);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 20;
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

    .error-overlay i {
      font-size: 4rem;
      color: #e74c3c;
      margin-bottom: 1rem;
    }

    .error-overlay h3 {
      margin: 0 0 0.5rem 0;
      color: #333;
    }

    .error-overlay p {
      margin: 0 0 1rem 0;
      color: #666;
      text-align: center;
    }

    .btn-primary {
      background-color: #667eea;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
    }

    .btn-primary:hover {
      background-color: #5a6fd8;
    }

    .model-annotations {
      position: absolute;
      bottom: 1rem;
      right: 1rem;
      background: rgba(255, 255, 255, 0.95);
      padding: 1rem;
      border-radius: 8px;
      max-width: 300px;
      max-height: 200px;
      overflow-y: auto;
    }

    .model-annotations h4 {
      margin: 0 0 0.75rem 0;
      color: #333;
      font-size: 1rem;
    }

    .annotation-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .annotation-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.3s;
    }

    .annotation-item:hover {
      background-color: #f0f0f0;
    }

    .annotation-item i {
      color: #667eea;
      font-size: 1.25rem;
    }

    .annotation-item span {
      font-size: 0.875rem;
      color: #333;
    }

    @media (max-width: 768px) {
      .model-controls {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
      }

      .control-group {
        justify-content: center;
      }

      .model-info {
        justify-content: center;
      }

      .model-annotations {
        position: static;
        max-width: none;
        margin: 1rem;
      }
    }
  `]
})
export class ModelViewerComponent implements OnInit, AfterViewInit {
  @Input() modelData!: ModelData;
  @ViewChild('modelCanvas', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('modelContainer', { static: false }) containerRef!: ElementRef<HTMLDivElement>;

  private scene: any;
  private camera: any;
  private renderer: any;
  private model: any;
  private controls: any;
  private isLoading = false;
  private error: string | null = null;
  private modelSize = '';
  private annotations: Array<{ icon: string; text: string; position?: [number, number, number] }> = [];

  ngOnInit(): void {
    this.setupAnnotations();
  }

  ngAfterViewInit(): void {
    this.initThreeJS();
    this.loadModel();
  }

  private initThreeJS(): void {
    const canvas = this.canvasRef.nativeElement;
    const container = this.containerRef.nativeElement;

    // Set canvas size
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;

    // Create scene
    this.scene = new window.THREE.Scene();
    this.scene.background = new window.THREE.Color(0xf0f0f0);

    // Create camera
    this.camera = new window.THREE.PerspectiveCamera(
      75,
      canvas.width / canvas.height,
      0.1,
      1000
    );

    // Set camera position based on model data
    if (this.modelData.cameraSettings) {
      this.camera.position.set(...this.modelData.cameraSettings.position);
      this.camera.lookAt(...this.modelData.cameraSettings.target);
    } else {
      this.camera.position.set(5, 5, 5);
      this.camera.lookAt(0, 0, 0);
    }

    // Create renderer
    this.renderer = new window.THREE.WebGLRenderer({ 
      canvas: canvas,
      antialias: true 
    });
    this.renderer.setSize(canvas.width, canvas.height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = window.THREE.PCFSoftShadowMap;

    // Add lighting
    const ambientLight = new window.THREE.AmbientLight(0x404040, 0.6);
    this.scene.add(ambientLight);

    const directionalLight = new window.THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    this.scene.add(directionalLight);

    // Add orbit controls
    this.controls = new window.THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;

    // Handle window resize
    window.addEventListener('resize', () => this.onWindowResize());

    // Start render loop
    this.animate();
  }

  private async loadModel(): Promise<void> {
    if (!this.modelData?.modelUrl) {
      this.error = 'Không có URL mô hình';
      return;
    }

    this.isLoading = true;
    this.error = null;

    try {
      const loader = this.getLoaderForFormat(this.modelData.format);
      
      loader.load(
        this.modelData.modelUrl,
        (model: any) => {
          this.model = model;
          this.scene.add(model);
          
          // Center the model
          const box = new window.THREE.Box3().setFromObject(model);
          const center = box.getCenter(new window.THREE.Vector3());
          model.position.sub(center);
          
          // Calculate model size
          const size = box.getSize(new window.THREE.Vector3());
          this.modelSize = `${size.x.toFixed(1)} × ${size.y.toFixed(1)} × ${size.z.toFixed(1)}`;
          
          this.isLoading = false;
        },
        (progress: any) => {
          console.log('Loading progress:', progress);
        },
        (error: any) => {
          this.error = 'Không thể tải mô hình 3D';
          this.isLoading = false;
          console.error('Model loading error:', error);
        }
      );
    } catch (error) {
      this.error = 'Lỗi khi tải mô hình';
      this.isLoading = false;
      console.error('Model loading error:', error);
    }
  }

  private getLoaderForFormat(format: string): any {
    switch (format.toLowerCase()) {
      case 'gltf':
      case 'glb':
        return new window.THREE.GLTFLoader();
      case 'obj':
        return new window.THREE.OBJLoader();
      case 'fbx':
        return new window.THREE.FBXLoader();
      default:
        throw new Error(`Unsupported format: ${format}`);
    }
  }

  private setupAnnotations(): void {
    // This would typically come from the model data or be configured
    this.annotations = [
      { icon: 'info', text: 'Điểm quan trọng 1', position: [1, 1, 1] },
      { icon: 'warning', text: 'Chú ý khu vực này', position: [-1, 1, 1] },
      { icon: 'star', text: 'Đặc điểm nổi bật', position: [0, 2, 0] }
    ];
  }

  private animate(): void {
    requestAnimationFrame(() => this.animate());
    
    if (this.controls) {
      this.controls.update();
    }
    
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private onWindowResize(): void {
    const canvas = this.canvasRef.nativeElement;
    const container = this.containerRef.nativeElement;
    
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    
    this.camera.aspect = canvas.width / canvas.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(canvas.width, canvas.height);
  }

  resetCamera(): void {
    if (this.controls) {
      this.controls.reset();
    }
    
    if (this.camera && this.modelData.cameraSettings) {
      this.camera.position.set(...this.modelData.cameraSettings.position);
      this.camera.lookAt(...this.modelData.cameraSettings.target);
    }
  }

  toggleWireframe(): void {
    if (this.model) {
      this.model.traverse((child: any) => {
        if (child.isMesh) {
          child.material.wireframe = !child.material.wireframe;
        }
      });
    }
  }

  toggleFullscreen(): void {
    const container = this.containerRef.nativeElement;
    
    if (!document.fullscreenElement) {
      container.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }

  highlightAnnotation(annotation: any): void {
    if (annotation.position && this.model) {
      // Focus camera on annotation position
      this.camera.position.set(
        annotation.position[0] + 2,
        annotation.position[1] + 2,
        annotation.position[2] + 2
      );
      this.camera.lookAt(...annotation.position);
    }
  }

  retryLoad(): void {
    this.loadModel();
  }
}
