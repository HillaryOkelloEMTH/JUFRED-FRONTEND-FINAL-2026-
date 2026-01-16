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
  paymentsUrl = `${environment.apiUrl}/api/v1/payments`

  constructor(private http: HttpClient) { 

  }

  public addSale(data: any): Observable<any>{
    return this.http.post(`${this.salesUrl}/create`, data, httpOptions)
  }
   
  public updateSale(id: any,amount:any, data: any): Observable<any>{
    console.log("data saved is ...", data)
    return this.http.put(`${this.salesUrl}/update?saleId=${id}&amount=${amount}`, data, httpOptions)
  }
  
  public fetchByDate(date:any): Observable<any> {
    return this.http.get(`${this.salesUrl}/get/by-date/${date}`, httpOptions)
  }

  public getByApproval(approved:any):Observable<any>{
    return this.http.get(`${this.salesUrl}/api/v1/stock-request/get/approved?approved=${approved}`);
  }

  public getByDateRange(from:any, to:any): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/sales/get/date-range?from=${from}&to=${to}`);
  }
  
  public getByCustomerCode(customerCode:any, from:any,to:any): Observable<any> {
    return this.http.get(`${this.salesUrl}/get/customer/date-range?customerCode=${customerCode}&from=${from}&to=${to}`);
  }

  public getBySalesPerson(repId:any,from:any,to:any): Observable<any> {
    return this.http.get(`${this.salesUrl}/get/sales-person/date-range?repId=${repId}&from=${from}&to=${to}`);
  }

  public getProducts(whseCode: any): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/stock/warehouse/${whseCode}`);
  }

  public getDetails(id: any): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/sale-items/sale/${id}`);
  }

  public deleteSale(id:any): Observable<any>{
    return this.http.delete(`${this.salesUrl}/delete/${id}`);
  }

  public fetchPayments(): Observable<any> {
    return this.http.get(`${this.salesUrl}/price/get/all`, httpOptions)
  }

  public addPayment(data:any): Observable<any>{
    return this.http.post(`${this.paymentsUrl}/add`,data,httpOptions)
  }

  public getPayment(from:any, to:any): Observable<any>{
    return this.http.get(`${this.paymentsUrl}/date-range/${from}/${to}`);
  }

  public getByCustomer(from:any,to:any,customerCode:any):Observable<any>{
    return this.http.get(`${this.paymentsUrl}/date-range/customer?from=${from}&to=${to}&customerCode=${customerCode}`);
  }

}
