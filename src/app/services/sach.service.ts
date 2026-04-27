import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE = 'https://localhost:7065/api';

@Injectable({
  providedIn: 'root'
})
export class SachService {
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(`${BASE}/sach`); }
  getById(id: number): Observable<any> { return this.http.get(`${BASE}/sach/${id}`); }
  create(body: any): Observable<any> { return this.http.post(`${BASE}/sach`, body); }
  update(id: number, body: any): Observable<any> { return this.http.put(`${BASE}/sach/${id}`, body); }
  delete(id: number): Observable<any> { return this.http.delete(`${BASE}/sach/${id}`); }
}
