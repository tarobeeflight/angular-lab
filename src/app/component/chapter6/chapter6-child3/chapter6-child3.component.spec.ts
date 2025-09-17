import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter6Child3Component } from './chapter6-child3.component';

describe('Chapter6Child3Component', () => {
  let component: Chapter6Child3Component;
  let fixture: ComponentFixture<Chapter6Child3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter6Child3Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter6Child3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
