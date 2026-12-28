import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiTodo } from '../models/api-todo.model';

/**
 * Service qui appelle l'API publique JSONPlaceholder.
 * HttpClient est injecté avec inject().
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

  getTodos(): Observable<ApiTodo[]> {
    return this.http.get<ApiTodo[]>(this.apiUrl);
  }
}
