import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageRougeComponent } from './page-rouge.component';

describe('PageRougeComponent', () => {
  let component: PageRougeComponent;
  let fixture: ComponentFixture<PageRougeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageRougeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageRougeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
