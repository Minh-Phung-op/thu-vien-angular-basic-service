import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE = 'https://localhost:7065/api';


@Injectable({
  providedIn: 'root'
})
export class PhieuMuonService {
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(`${BASE}/phieumuon`); }
  getById(id: number): Observable<any> { return this.http.get(`${BASE}/phieumuon/${id}`); }
  create(body: any): Observable<any> { return this.http.post(`${BASE}/phieumuon/muon`, body); }
  // update(id: number, body: any): Observable<any> { return this.http.put(`${BASE}/phieumuon/${id}`, body); }
  delete(id: number): Observable<any> { return this.http.delete(`${BASE}/phieumuon/${id}`); }
}
