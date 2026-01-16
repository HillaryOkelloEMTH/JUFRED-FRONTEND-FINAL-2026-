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

export class StockService {
  headers = new HttpHeaders().set('Content-Type', 'application/json');
  constructor(private http: HttpClient) { }

  stockUrl = `${environment.apiUrl}/api/v1/stock/`;
  stockStatUrl = `${environment.apiUrl}/api/v1/stock-stats`;

  public getStock(): Observable<any> {
    return this.http.get(this.stockUrl + `warehouse/master`)
  }

  addNewStock(action:string, data: any): Observable<any> {
    if(action === 'remove'){
    return this.http.post(this.stockUrl + `remove/`,data, httpOptions)
    }
    else{
      return this.http.post(this.stockUrl + `add/`,data, httpOptions)
    }
  }

  deleteStock(id: any): Observable<any> {
    return this.http.delete(this.stockUrl + `delete/` + id, httpOptions)
  }

  updateStock(data: any,id:number): Observable<any> {
    return this.http.put(this.stockUrl + `update/${id}`, data, httpOptions)
  }

  public getProducts(whseCode: any): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/stock/warehouse/${whseCode}`);
  }

  public getMasterHistory(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/stock-move/warehouse/master`);
  }

  public getBywhseCode(whseCode:any): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/stock-move/warehouse/${whseCode}`);
  }

 

  public getByCodeandRange(whseCode:any,fromDate:any, toDate:any): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/stock-move/warehouse/date-range/${whseCode}/${fromDate}/${toDate}`);
  }

  public transferWarehouse(data: any) : Observable<any>{
    return this.http.post(`${this.stockUrl}transfer`, data);
  }

  getWhseStatData():Observable<any>{
    return this.http.get(`${this.stockStatUrl}/warehouse/wh0`)
  }

  getWhseValueData(whseCode:any):Observable<any>{
    return this.http.get(`${this.stockStatUrl}/warehouse/${whseCode}`);
  }

  getWhseValue(whseCode:any):Observable<any>{
    return this.http.get(`${this.stockStatUrl}/warehouse/value/${whseCode}`);
  }
 public getByDateRange(fromDate:any, toDate:any): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api/v1/stock-move/date-range/${fromDate}/${toDate}`);
  }
}


