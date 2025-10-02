import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessagesUser } from './messages-user';

describe('MessagesUser', () => {
  let component: MessagesUser;
  let fixture: ComponentFixture<MessagesUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessagesUser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MessagesUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
