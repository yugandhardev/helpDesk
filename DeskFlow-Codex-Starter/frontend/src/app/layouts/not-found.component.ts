import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  template: '<h1>Page not found</h1><a mat-button routerLink="/status">System status</a>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {}
