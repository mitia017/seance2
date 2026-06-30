import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageBleuComponent } from './page-bleu.component';

describe('PageBleuComponent', () => {
  let component: PageBleuComponent;
  let fixture: ComponentFixture<PageBleuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageBleuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageBleuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
