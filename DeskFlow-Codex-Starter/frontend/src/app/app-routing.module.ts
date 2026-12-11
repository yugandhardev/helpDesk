import { NgModule } from '@angular/core';
import { RouterModule, type Routes } from '@angular/router';

import { MainLayoutComponent } from './layouts/main-layout.component';
import { NotFoundComponent } from './layouts/not-found.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'status' },
      {
        path: 'status',
        loadChildren: () =>
          import('./features/status/status.module').then((module) => module.StatusModule),
      },
      { path: '**', component: NotFoundComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
