import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MokujiComponent } from './mokuji.component';

describe('MokujiComponent', () => {
  let component: MokujiComponent;
  let fixture: ComponentFixture<MokujiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MokujiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MokujiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
