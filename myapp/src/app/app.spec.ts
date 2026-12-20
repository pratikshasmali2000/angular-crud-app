import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });


  it('should render the registration form', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Create account');
    expect(compiled.querySelector('#firstName')).toBeTruthy();
    expect(compiled.querySelector('#lastName')).toBeTruthy();
  });

  it('should register a user with both names', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.firstName = '  Pratiksha  ';
    app.lastName = '  Mali  ';
    app.register();

    expect(app.registeredName()).toBe('Pratiksha Mali');
  });

  it('should not register when first name is empty', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.firstName = '   ';
    app.lastName = 'Mali';
    app.register();

    expect(app.registeredName()).toBe('');
  });

  it('should not register when last name is empty', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.firstName = 'Pratiksha';
    app.lastName = '   ';
    app.register();

    expect(app.registeredName()).toBe('');
  });

  it('should display the welcome message after registration', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.firstName = 'Pratiksha';
    app.lastName = 'Mali';
    app.register();
    fixture.detectChanges();
    await fixture.whenStable();

    const welcomeMessage =
      fixture.nativeElement.querySelector('[role="status"]');
    expect(welcomeMessage?.textContent).toContain(
      'Welcome, Pratiksha Mali!',
    );
  });

  it('should not display a welcome message before registration', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const welcomeMessage =
      fixture.nativeElement.querySelector('[role="status"]');
    expect(welcomeMessage).toBeNull();
  });

  it('should keep both name fields initially empty', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const firstNameInput =
      fixture.nativeElement.querySelector('#firstName') as HTMLInputElement;
    const lastNameInput =
      fixture.nativeElement.querySelector('#lastName') as HTMLInputElement;

    expect(firstNameInput.value).toBe('');
    expect(lastNameInput.value).toBe('');
  });

  it('should submit entered names through the registration form', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.firstName = 'Sam';
    app.lastName = 'Smith';
    fixture.detectChanges();

    const form =
      fixture.nativeElement.querySelector('form') as HTMLFormElement;

    form.dispatchEvent(
      new SubmitEvent('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    await fixture.whenStable();

    expect(
      fixture.nativeElement.querySelector('[role="status"]')?.textContent,
    ).toContain('Welcome, Sam Smith!');
  });

  it('should not register when both names are empty', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.firstName = '';
    app.lastName = '';
    app.register();

    expect(app.registeredName()).toBe('');
  });

  it('should replace the previous registered name', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.firstName = 'Pratiksha';
    app.lastName = 'Mali';
    app.register();
    app.firstName = 'Anita';
    app.lastName = 'Patil';
    app.register();

    expect(app.registeredName()).toBe('Anita Patil');
  });
});
