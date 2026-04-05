import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // private apiUrl = ' http://localhost:5138/api/auth';

  constructor(private https: HttpClient) {}

  register(data: any) {
    return this.https.post(`http://localhost:5138/api/auth/register`, data);
  }

  login(data: any) {
    return this.https .post(`http://localhost:5138/api/auth/login`, data);
  }
}