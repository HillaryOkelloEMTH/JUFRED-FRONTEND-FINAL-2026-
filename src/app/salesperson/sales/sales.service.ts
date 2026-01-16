import { Injectable } from '@angular/core';
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

const httpOptions={
  headers: new HttpHeaders({ 'Content-Type': 'application/json'})
};


@Injectable({
  providedIn: 'root'
})

export class SalesService {
  salesUrl = `${environment.apiUrl}/api/v1/sales`

  constructor(private http: HttpClient) { 

  }

  public addSale(data: any): Observable<any>{
    return this.http.post(`${this.salesUrl}/create`, data, httpOptions)
  }
   
  public updateSale(id: any, data: any,): Observable<any>{
    return this.http.put(`${environment.apiUrl}/api/v1/price/update/${id}`, data, httpOptions)
  }
  
  public fetchByDate(date:any): Observable<any> {
    return this.http.get(`${this.salesUrl}/get/by-date/${date}`, httpOptions)
  }

  public getByApproval(approved:any):Observable<any>{
    return this.http.get(`${this.salesUrl}/api/v1/stock-request/get/approved?approved=${approved}`);
  }

  public getByDateRange(fromDate:any, toDate:any): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/stock-move/date-range/${fromDate}/${toDate}`);
  }

  public getByCustomerCode(customerCode:any, from:any,to:any): Observable<any> {
    return this.http.get(`${this.salesUrl}/get/customer/date-range?customerCode=${customerCode}&from=${from}&to=${to}`);
  }
}
