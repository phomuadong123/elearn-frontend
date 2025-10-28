import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/courses',
    pathMatch: 'full'
  },
  {
    path: 'courses',
    loadComponent: () => import('./features/course-catalog/course-catalog.component').then(m => m.CourseCatalogComponent)
  },
  {
    path: 'course/:id',
    loadComponent: () => import('./features/course-player/course-player.component').then(m => m.CoursePlayerComponent)
  },
  {
    path: 'instructor',
    loadChildren: () => import('./features/instructor/instructor.routes').then(m => m.instructorRoutes)
  },
  {
    path: 'auth',
    loadChildren: () => import('./core/auth/auth.routes').then(m => m.authRoutes)
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
