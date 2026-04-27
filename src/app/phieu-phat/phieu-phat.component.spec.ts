import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhieuPhatComponent } from './phieu-phat.component';

describe('PhieuPhatComponent', () => {
  let component: PhieuPhatComponent;
  let fixture: ComponentFixture<PhieuPhatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PhieuPhatComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PhieuPhatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
