import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Certfication } from './certfication';

describe('Certfication', () => {
  let component: Certfication;
  let fixture: ComponentFixture<Certfication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Certfication]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Certfication);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
