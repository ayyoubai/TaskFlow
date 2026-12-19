import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileForm } from './profile-form.component';

describe('ProfileForm', () => {
  let component: ProfileForm;
  let fixture: ComponentFixture<ProfileForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should validate the email signal', () => {
    component.email.set('pas-un-email');
    expect(component.emailValid()).toBe(false);
    component.email.set('nom@domaine.com');
    expect(component.emailValid()).toBe(true);
  });
});
