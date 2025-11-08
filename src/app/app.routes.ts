import { Routes } from '@angular/router';
import { ComponentCard } from './card/component-card/component-card';
import { ComponentListDocs } from './list-docs/component-list-docs/component-list-docs';
import { ComponentOnlyOfficeViewer } from './only-office-viewer/component-only-office-viewer/component-only-office-viewer';



export const routes: Routes = [
  { path: 'card', component: ComponentCard }, 
  { path: 'view', component: ComponentOnlyOfficeViewer },
  { path: '', component: ComponentListDocs }

  
  // ✅ Редирект на docs
  //{ path: '', redirectTo: 'docs', pathMatch: 'full' },

  // ✅ Чтобы все неизвестные пути вели на docs (опционально)
  //{ path: '**', redirectTo: 'docs' }
];