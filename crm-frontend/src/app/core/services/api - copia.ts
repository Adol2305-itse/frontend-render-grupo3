//import { Injectable } from '@angular/core';

//@Injectable({
//  providedIn: 'root',
//})
//export class Api {}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private API_URL = 'http://localhost:4000/api';

  constructor(private http: HttpClient) {}

  // ===== USERS =====
  getUsers(): Observable<any> {
    return this.http.get(`${this.API_URL}/usuarios`);
  }

  
  
  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.API_URL}/usuarios/${id}`);
  }

  // ===== AUTH =====
  login(data: any): Observable<any> {
    return this.http.post(`${this.API_URL}/auth/login`, data);
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.API_URL}/auth/register`, data);
  }
}