import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingHarness } from '@angular/router/testing';

import { AppModule } from './app.module';

describe('foundation routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppModule, NoopAnimationsModule],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('loads system status at the root and allows retry after a failed check', async () => {
    const harness = await RouterTestingHarness.create('/');
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('/api/v1/health').flush({}, { status: 503, statusText: 'Unavailable' });
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('API is unavailable.');

    harness.routeNativeElement?.querySelector<HTMLButtonElement>('mat-card button')?.click();
    http.expectOne('/api/v1/health').flush({ success: true, data: { status: 'up' } });
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('API is responding.');
    http.verify();
  });

  it('shows a recovery link for unknown URLs', async () => {
    const harness = await RouterTestingHarness.create('/unknown');
    expect(harness.routeNativeElement?.textContent).toContain('Page not found');
    expect(harness.routeNativeElement?.querySelector('main a')?.getAttribute('href')).toBe(
      '/status',
    );
  });
});
