import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialogRef } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { SalespersonComponent } from '../../salesperson/salesperson/salesperson.component';
import { LookupsService } from '../lookups.service';
import { DatePipe } from '@angular/common';
import { FormBuilder, FormGroup } from '@angular/forms';
import { SalesService } from '../../sales/sales.service';

@Component({
  selector: 'app-sale-details-lkup',
  templateUrl: './sale-details-lkup.component.html',
  styleUrls: ['./sale-details-lkup.component.sass']
})
export class SaleDetailsLkupComponent implements OnInit {

  displayedColumns: string [] =[
   'id',
    'customerName',
    'totalAmt',
    'createdBy',
    'saleDate',   
    ]

  fromDate:string;
  toDate:string;
  filterBy: string = '';
  filterForm: FormGroup;
  selectedFilter: string = '';
  dataSource!: MatTableDataSource<any>;
  IsLoading: boolean;
  subscription!: Subscription;
  isdata: boolean = false;
  isLoading:boolean = false;
  data: any;
  sales: any[] = [] 

  constructor(
    private salesService: SalesService,
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private lookupsService: LookupsService,
    private snackBar: SnackbarService,
    public dialogRef: MatDialogRef<SalespersonComponent>
  ) { }

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild("filter", { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: "0px", y: "0px" };

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      startDate: [''],
      endDate: [''],
    })
    this.getData()
   
  }

  onFilterChange(filter: string) {
    this.selectedFilter = filter;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getData() {
    const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');

    this.isLoading = true;
    this.lookupsService.getSalesByDate(today).subscribe({
      next:(res:any) => {
        console.log('sales persssss', res)
      this.handleResponse(res);
        },
        error: (err) => {
       this.handleError(err)
        }
    })
  }

  filterByDate() {
    this.fromDate = this.datePipe.transform(
      this.filterForm.value.startDate,
      'yyyy-MM-dd'
    );
    this.toDate = this.datePipe.transform(
      this.filterForm.value.endDate,
      'yyyy-MM-dd'
    );
    this.isLoading = true;

    console.log('From Date:', this.fromDate, 'To Date:', this.toDate);
    this.salesService.getByDateRange(this.fromDate, this.toDate).subscribe({
      next: (res: any) => {
        this.handleResponse(res);
      },
      error: (err) => this.handleError(err),
      complete: () => {},
    });
  }
 
  private handleResponse(res: any): void {
    this.isLoading = false;
    if (res.entity.length > 0) {
      this.data = true;
      console.log('Data retrieved is:', res);

      this.dataSource = new MatTableDataSource(res.entity);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.snackBar.showNotification('snackbar-success', res.message);
    } else {
      this.data = false;
      this.dataSource = new MatTableDataSource(null);
    }
  }

  private handleError(err: any): void {
    this.isLoading = false;
    this.data = false;
    console.log('Caught error is:', err);
    this.snackBar.showNotification('snackbar-danger', err);
  }

  onSelectSales(sales: any) {
    console.log(sales); 
    this.dialogRef.close({ sales: { name: sales.customerName, code: sales.code } });
  }

}
