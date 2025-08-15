import { TestBed } from '@angular/core/testing';

import { ChapterSectionService } from './chapter-section.service';

describe('ChapterSectionService', () => {
  let service: ChapterSectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChapterSectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
