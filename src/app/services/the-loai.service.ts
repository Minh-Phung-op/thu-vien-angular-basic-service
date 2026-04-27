import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE = 'https://localhost:7065/api';

@Injectable({
  providedIn: 'root'
})
export class TheLoaiService {
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(`${BASE}/theloai/getAll`); }
  getById(id: number): Observable<any> { return this.http.get(`${BASE}/theloai/getById/${id}`); }
  create(body: any): Observable<any> { return this.http.post(`${BASE}/theloai/create`, body); }
  update(id: number, body: any): Observable<any> { return this.http.put(`${BASE}/theloai/update/${id}`, body); }
  delete(id: number): Observable<any> { return this.http.delete(`${BASE}/theloai/delete/${id}`); }
}
