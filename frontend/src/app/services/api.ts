import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Api {
  
  private apiUrl = 'http://127.0.0.1:8000/api/download'

  constructor (private http: HttpClient) {}

  download(): Observable<any> {
    return this.http.get(this.apiUrl, {
      responseType: 'text'
    });
  }

}
