import { Routes } from '@angular/router';
import { PageRougeComponent } from './pages/page-rouge/page-rouge.component';
import { PageVertComponent } from './pages/page-vert/page-vert.component';
import { PageBleuComponent } from './pages/page-bleu/page-bleu.component';

export const routes: Routes = [
  { path: '', redirectTo: 'rouge', pathMatch: 'full' },

  { path: 'rouge', component: PageRougeComponent },
  { path: 'vert', component: PageVertComponent },
  { path: 'bleu', component: PageBleuComponent }
];
