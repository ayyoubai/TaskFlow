import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ApiTasks } from './api-tasks.component';
import { ApiService } from '../services/api.service';

describe('ApiTasks', () => {
  let component: ApiTasks;
  let fixture: ComponentFixture<ApiTasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiTasks],
      providers: [
        {
          provide: ApiService,
          useValue: {
            getTodos: () =>
              of([
                {
                  userId: 1,
                  id: 1,
                  title: 'Tâche de test',
                  completed: false,
                },
              ]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ApiTasks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the todos received from the API', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Tâche de test');
  });
});
