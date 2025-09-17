import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter6Child2Component } from './chapter6-child2.component';

describe('Chapter6Child2Component', () => {
  let component: Chapter6Child2Component;
  let fixture: ComponentFixture<Chapter6Child2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter6Child2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter6Child2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
