import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SyntaxBlockComponent } from './syntax-block.component';

describe('SyntaxBlockComponent', () => {
  let component: SyntaxBlockComponent;
  let fixture: ComponentFixture<SyntaxBlockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SyntaxBlockComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SyntaxBlockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
