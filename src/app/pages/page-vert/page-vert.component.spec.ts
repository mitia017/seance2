import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageVertComponent } from './page-vert.component';

describe('PageVertComponent', () => {
  let component: PageVertComponent;
  let fixture: ComponentFixture<PageVertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageVertComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageVertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
