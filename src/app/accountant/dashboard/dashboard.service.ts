import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};
@Injectable({
  providedIn: 'root'
})

export class DashboardService {

  salesUrl = `${environment.apiUrl}/api/v1/sales/`

  constructor(private http: HttpClient) { 

  }
 
  public getPaymentModeData(month:any, year:any): Observable<any> {
    return this.http.get(`${this.salesUrl}payment/mode/${month}/${year}`, httpOptions);
  }

  public getTodayStats(): Observable<any> {
    return this.http.get(`${this.salesUrl}today-stats`);
  }

  public getRepStats(): Observable<any> {
    return this.http.get(`${this.salesUrl}rep-stats`);
  }

  public getDailySales(month:any, year:any): Observable<any> {
    return this.http.get(`${this.salesUrl}day-trend/${month}/${year}`);
  }

  public getMonthlySales(year: any): Observable<any> {
    return this.http.get(`${this.salesUrl}month-trend/${year}`);
  }
  
}