import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';

import { StatusComponent } from './status.component';

@NgModule({
  declarations: [StatusComponent],
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    RouterModule.forChild([{ path: '', component: StatusComponent }]),
  ],
})
export class StatusModule {}
