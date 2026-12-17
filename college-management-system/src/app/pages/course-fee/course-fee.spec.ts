import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseFee } from './course-fee';

describe('CourseFee', () => {
  let component: CourseFee;
  let fixture: ComponentFixture<CourseFee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseFee],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseFee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
