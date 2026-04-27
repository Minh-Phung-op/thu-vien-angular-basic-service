import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE = 'https://localhost:7065/api';

@Injectable({
  providedIn: 'root'
})
export class DocGiaService {
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(`${BASE}/docgia`); }
  getById(id: number): Observable<any> { return this.http.get(`${BASE}/docgia/${id}`); }
  create(body: any): Observable<any> { return this.http.post(`${BASE}/docgia/create-docgia`, body); }
  update(id: number, body: any): Observable<any> { return this.http.put(`${BASE}/docgia/update-docgia/${id}`, body); }
  delete(id: number): Observable<any> { return this.http.delete(`${BASE}/docgia/delete-docgia/${id}`); }
}
