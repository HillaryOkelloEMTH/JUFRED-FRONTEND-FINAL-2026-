import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {

  headers = new HttpHeaders().set('Content-Type', 'application/json');

  constructor(private http: HttpClient) { }

  invoiceUrl = `${environment.apiUrl}/api/v1/invoice/`;
 salesUrl = `${environment.apiUrl}/`

  addInvoice(data):Observable<any>{
    return this.http.post(this.invoiceUrl + `add`, data, httpOptions)
  }
  
  getInvoices():Observable<any>{
    return this.http.get(this.invoiceUrl + `get/all`, httpOptions)
  }

  getInvoiceItems(id):Observable<any>{
    return this.http.get(this.invoiceUrl + `items/${id}`, httpOptions)
  }

  approvePaymentStatus(id:any): Observable<any>{
    return this.http.put<any>(this.invoiceUrl +`update-payment/${id}`,{})
  }
  public getByDateRange(from:any, to:any): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/invoice/get/date-range?from=${from}&to=${to}`);
  }
  public getByCustomerCode(customerCode:any, from:any,to:any): Observable<any> {
    return this.http.get(`${this.salesUrl}/get/customer/date-range?customerCode=${customerCode}&from=${from}&to=${to}`);
  }

}






