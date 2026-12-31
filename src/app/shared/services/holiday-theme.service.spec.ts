import { TestBed } from '@angular/core/testing';
import { HolidayThemeService } from './holiday-theme.service';
import { StorageService } from './storageService.service';

describe('HolidayThemeService', () => {
  let service: HolidayThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [HolidayThemeService, StorageService],
    });
    service = TestBed.inject(HolidayThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should activate Christmas for the entire Sunday-Saturday week containing Dec 25 (2026)', () => {
    // In 2026, Dec 25 is Friday -> week is Sun Dec 20 through Sat Dec 26
    expect(service.resolveHolidayForDate(new Date(2026, 11, 19, 23, 59))).toBe('none');
    expect(service.resolveHolidayForDate(new Date(2026, 11, 20, 0, 0))).toBe('christmas');
    expect(service.resolveHolidayForDate(new Date(2026, 11, 25, 12, 0))).toBe('christmas');
    expect(service.resolveHolidayForDate(new Date(2026, 11, 26, 23, 59))).toBe('christmas');
  });

  it('should activate New Year across year boundary (Dec 27 2026 - Jan 2 2027)', () => {
    // Jan 1 2027 is Friday -> week is Sun Dec 27 2026 through Sat Jan 2 2027
    expect(service.resolveHolidayForDate(new Date(2026, 11, 27, 0, 0))).toBe('new-year');
    expect(service.resolveHolidayForDate(new Date(2026, 11, 31, 19, 0))).toBe('new-year');
    expect(service.resolveHolidayForDate(new Date(2027, 0, 1, 12, 0))).toBe('new-year');
    expect(service.resolveHolidayForDate(new Date(2027, 0, 2, 23, 59))).toBe('new-year');
    expect(service.resolveHolidayForDate(new Date(2027, 0, 3, 0, 0))).toBe('none');
  });

  it('should resolve Festa Junina (Jun 24) and Halloween (Oct 31) for their full weeks', () => {
    // 2026: Jun 24 is Wednesday -> Sun Jun 21 to Sat Jun 27
    expect(service.resolveHolidayForDate(new Date(2026, 5, 21, 10, 0))).toBe('festa-junina');
    expect(service.resolveHolidayForDate(new Date(2026, 5, 27, 18, 0))).toBe('festa-junina');

    // 2026: Oct 31 is Saturday -> Sun Oct 25 to Sat Oct 31
    expect(service.resolveHolidayForDate(new Date(2026, 9, 25, 10, 0))).toBe('halloween');
    expect(service.resolveHolidayForDate(new Date(2026, 9, 31, 22, 0))).toBe('halloween');
    expect(service.resolveHolidayForDate(new Date(2026, 10, 1, 0, 0))).toBe('none');
  });

  it('should compute Easter 2026 (April 5) and Carnival 2026 (Feb 17)', () => {
    const easter2026 = service.getEasterSunday(2026);
    expect(easter2026.getFullYear()).toBe(2026);
    expect(easter2026.getMonth()).toBe(3); // April
    expect(easter2026.getDate()).toBe(5);

    expect(service.resolveHolidayForDate(new Date(2026, 3, 5, 12, 0))).toBe('easter');
    expect(service.resolveHolidayForDate(new Date(2026, 1, 17, 12, 0))).toBe('carnival');
  });

  it('should resolve Birthday (May 12) for its full Sunday-Saturday week', () => {
    // 2026: May 12 is Tuesday -> Sun May 10 to Sat May 16
    expect(service.resolveHolidayForDate(new Date(2026, 4, 9, 23, 59))).toBe('none');
    expect(service.resolveHolidayForDate(new Date(2026, 4, 10, 0, 0))).toBe('birthday');
    expect(service.resolveHolidayForDate(new Date(2026, 4, 12, 12, 0))).toBe('birthday');
    expect(service.resolveHolidayForDate(new Date(2026, 4, 16, 23, 59))).toBe('birthday');
    expect(service.resolveHolidayForDate(new Date(2026, 4, 17, 0, 0))).toBe('none');
  });

  it('should resolve Programmers Day (256th day - Sep 13 2026) for its full week', () => {
    // 2026 is not a leap year: 256th day is Sunday Sep 13 -> Sun Sep 13 to Sat Sep 19
    expect(service.resolveHolidayForDate(new Date(2026, 8, 12, 23, 59))).toBe('none');
    expect(service.resolveHolidayForDate(new Date(2026, 8, 13, 12, 0))).toBe('programmers-day');
    expect(service.resolveHolidayForDate(new Date(2026, 8, 19, 23, 59))).toBe('programmers-day');
    expect(service.resolveHolidayForDate(new Date(2026, 8, 20, 0, 0))).toBe('none');
  });
});
