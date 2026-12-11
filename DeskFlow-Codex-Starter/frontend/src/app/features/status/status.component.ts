import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BehaviorSubject, catchError, map, of, startWith, switchMap } from 'rxjs';

@Component({
  selector: 'app-status',
  templateUrl: './status.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusComponent {
  private readonly http = inject(HttpClient);
  private readonly refresh$ = new BehaviorSubject<void>(undefined);

  // Each check replaces the previous request, while errors leave the retry stream active.
  readonly status$ = this.refresh$.pipe(
    switchMap(() =>
      this.http.get<{ success: boolean; data: { status: string } }>('/api/v1/health').pipe(
        map((response) =>
          response.success && response.data?.status === 'up'
            ? 'API is responding.'
            : 'API is unavailable.',
        ),
        catchError(() => of('API is unavailable.')),
        startWith('Checking API health…'),
      ),
    ),
  );

  refresh(): void {
    this.refresh$.next();
  }
}
