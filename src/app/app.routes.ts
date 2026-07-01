import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'rouge', pathMatch: 'full' },

  {
    path: 'rouge',
    loadComponent: () => import('./pages/page-rouge/page-rouge.component').then(m => m.PageRougeComponent)
  },
  {
    path: 'vert',
    loadComponent: () => import('./pages/page-vert/page-vert.component').then(m => m.PageVertComponent)
  },
  {
    path: 'bleu',
    loadComponent: () => import('./pages/page-bleu/page-bleu.component').then(m => m.PageBleuComponent)
  }
];
