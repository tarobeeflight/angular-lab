import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter6Child4Component } from './chapter6-child4.component';

describe('Chapter6Child4Component', () => {
  let component: Chapter6Child4Component;
  let fixture: ComponentFixture<Chapter6Child4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter6Child4Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter6Child4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
