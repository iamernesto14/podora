import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminConfessionComponent } from './admin-confession.component';

describe('AdminConfessionComponent', () => {
  let component: AdminConfessionComponent;
  let fixture: ComponentFixture<AdminConfessionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminConfessionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminConfessionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
