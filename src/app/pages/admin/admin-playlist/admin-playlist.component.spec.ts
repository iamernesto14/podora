import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPlaylistComponent } from './admin-playlist.component';

describe('AdminPlaylistComponent', () => {
  let component: AdminPlaylistComponent;
  let fixture: ComponentFixture<AdminPlaylistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPlaylistComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminPlaylistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
