import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE = 'https://localhost:7065/api';

@Injectable({
  providedIn: 'root'
})
export class PhieuPhatService {
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(`${BASE}/phieuphat`); }
  getById(id: number): Observable<any> { return this.http.get(`${BASE}/phieuphat/${id}`); }
  create(body: any): Observable<any> { return this.http.post(`${BASE}/phieuphat/create-phieuphat`, body); }
  update(id: number, body: any): Observable<any> { return this.http.put(`${BASE}/phieuphat/update-phieuphat/${id}`, body); }
  delete(id: number): Observable<any> { return this.http.delete(`${BASE}/phieuphat/delete-phieuphat/${id}`); }
}
