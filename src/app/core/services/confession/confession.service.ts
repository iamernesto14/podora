import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Confession, ConfessionResponse } from '../../../models/confession.model';
import { environment } from '../../../../environments/enviroment';


@Injectable({
  providedIn: 'root',
})
export class ConfessionService {
  private readonly baseUrl = environment.apiUrl; 

  constructor(private http: HttpClient) {}

  postConfession(confession: Confession): Observable<ConfessionResponse> {
    const url = `${this.baseUrl}/confessions`;
    return this.http.post<ConfessionResponse>(url, confession).pipe(
      catchError((error) => {
        console.error('Error submitting confession:', error);
        return throwError(() => error);
      })
    );
  }
}
