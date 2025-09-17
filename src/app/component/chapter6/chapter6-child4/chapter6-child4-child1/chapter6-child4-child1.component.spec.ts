import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter6Child4Child1Component } from './chapter6-child4-child1.component';

describe('Chapter6Child4Child1Component', () => {
  let component: Chapter6Child4Child1Component;
  let fixture: ComponentFixture<Chapter6Child4Child1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter6Child4Child1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter6Child4Child1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
