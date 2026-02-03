import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment.development';
import {ServerResponse} from '../../../interface/server-response';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private http: HttpClient) {
  }

  login(obj: any): Observable<ServerResponse> {
    return this.http.post<ServerResponse>(environment.apiUrl + 'auth/login', obj);
  }

  register(obj: any): Observable<ServerResponse> {
    return this.http.post<ServerResponse>(environment.apiUrl + 'auth/register', obj);
  }
}
