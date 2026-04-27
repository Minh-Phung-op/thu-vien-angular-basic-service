import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TheLoaiComponent } from './the-loai.component';

describe('TheLoaiComponent', () => {
  let component: TheLoaiComponent;
  let fixture: ComponentFixture<TheLoaiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TheLoaiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TheLoaiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
