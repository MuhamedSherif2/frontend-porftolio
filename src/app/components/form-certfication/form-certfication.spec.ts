import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCertfication } from './form-certfication';

describe('FormCertfication', () => {
  let component: FormCertfication;
  let fixture: ComponentFixture<FormCertfication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCertfication]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCertfication);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
