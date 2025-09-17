import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SyntaxExplainComponent } from './syntax-explain.component';

describe('SyntaxExplainComponent', () => {
  let component: SyntaxExplainComponent;
  let fixture: ComponentFixture<SyntaxExplainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SyntaxExplainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SyntaxExplainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
