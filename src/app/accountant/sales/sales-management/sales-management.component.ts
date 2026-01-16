import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { SalesService } from '../sales.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { UpdateSalesComponent } from '../forms/update-sales/update-sales.component';
import { Subscription } from 'rxjs';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { DatePipe } from '@angular/common';
import { CustomerLkupComponent } from 'src/app/accountant/lookups/customer-lkup/customer-lkup.component';
import { SalespersonLkupComponent } from 'src/app/accountant/lookups/salesperson-lkup/salesperson-lkup.component';
import { Router } from '@angular/router';
import { ViewSalesComponent } from '../forms/view-sales/view-sales.component';
import { DeleteSalesComponent } from '../forms/delete-sales/delete-sales.component';
@Component({
  selector: 'app-sales-management',
  templateUrl: './sales-management.component.html',
  styleUrls: ['./sales-management.component.sass'],
})
export class SalesManagementComponent implements OnInit {
  totalPaidAmount: number = 0;
  creditSalesAmount: number = 0;
  totalSalesCount: number = 0;
  totalSalesAmount: number = 0;
  totalAmount: number = 0;
  sales: { credit: number; paid: number } = { credit: 0, paid: 0 };
  count: number = 0;
  selectedFilter: string = '';
  subscription!: Subscription;
  filterform: FormGroup;
  selected = '';

  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild('filter', { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: '0px', y: '0px' };

  filterBy: string = '';
  data: any;
  isdata: boolean = false;
  isLoading: boolean = false;

  displayedColumns: string[] = [
    'id',
    'saleDate',
    'customerName',
    'totalAmt',
    'paymentMode',
    'isPaid',
    'code',
    'createdBy',
    'viewSale',
    'action',
  ];
  fromDate: string;
  toDate: string;
  customers: any;
  customerCode: any;
  salesperson: any;
  salespersonId: any;
  from: string;
  to: string;
  startDt: any;
  endDte: any;

  constructor(
    private fb: FormBuilder,
    private salesService: SalesService,
    private dialog: MatDialog,
    private snackBar: SnackbarService,
    private datePipe: DatePipe,
    private router: Router
  ) {}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  ngOnInit(): void {
    this.filterform = this.fb.group({
      startDate: [''],
      endDate: [''],
      customer: [''],
      from: [''],
      to: [''],
      salesperson: [''],
      startDt: [''],
      endDte: [''],
    });

    this.getData();
  }

  onFilterChange(filter: string) {
    this.selectedFilter = filter;
  }

  calculateTotals(sales: any[]) {
    this.totalPaidAmount = 0;
    this.creditSalesAmount = 0;
    this.totalSalesCount = 0;
    this.totalSalesAmount = 0;
    this.totalAmount = 0;

    sales.forEach((sale: any) => {
      const totalAmount = sale.totalAmt || 0;
      this.totalSalesAmount += totalAmount;
      this.totalSalesCount++;

      if (
        sale.paymentMode === 'CASH' ||
        sale.paymentMode === 'CHEQUE' ||
        sale.paymentMode === 'MPESA'
      ) {
        this.totalPaidAmount += totalAmount;
      } else if (sale.paymentMode === 'CREDIT') {
        this.creditSalesAmount += totalAmount;
      }
    });
  }

  getData() {
    const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');

    this.selected = '';
    this.isLoading = true;
    this.isdata = false;
    this.salesService.fetchByDate(today).subscribe({
      next: (res: any) => {
        this.data = res;

        this.isLoading = false;
        if (res.entity && res.entity.length > 0) {
          this.isdata = true;

          this.calculateTotals(res.entity);

          // Binding with the datasource
          this.dataSource = new MatTableDataSource(res.entity);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        } else {
          this.isLoading = false;
          this.isdata = false;
          this.dataSource = new MatTableDataSource<any>(this.data);
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.isdata = false;
        this.dataSource = new MatTableDataSource<any>(this.data);
      },
    });
  }

  filterByCustomer(skipDialog:boolean = false) {
    if (! skipDialog) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '60%';

    const dialogRef = this.dialog.open(CustomerLkupComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.customers = result.customers;
        console.log('customers', this.customers);

        const customerNames = this.customers
          .map((customer: any) => customer.name)
          .join(', ');
        const customerCodes = this.customers
          .map((customer: any) => customer.code)
          .join(', ');

        this.filterform.patchValue({
          customer: customerNames,
          customerCode: customerCodes,
        });

        this.customerCode = customerCodes;
        console.log('Selected customer code:', this.customerCode);
  
      }
      this.executeCustomerFilter();
    });
  }else{
      this.executeCustomerFilter();
    }
  }
  private executeCustomerFilter() {
    this.isLoading = true;
  
    this.from = this.datePipe.transform(
      this.filterform.value.from,
      'yyyy-MM-dd'
    );
    this.to = this.datePipe.transform(this.filterform.value.to, 'yyyy-MM-dd');
  
    this.subscription = this.salesService
      .getByCustomerCode(this.customerCode, this.from, this.to)
      .subscribe({
        next: (res: any) => {
          this.calculateTotals(res.entity);
          this.handleResponse(res);
        },
        error: (err) => this.handleError(err),
        complete: () => {
          this.isLoading = false;
        },
      });
  }

  filterBySalesperson(skipDialog:boolean = false) {
    if (!skipDialog){
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '60%';
    dialogConfig.data = {};

    const dialogRef = this.dialog.open(SalespersonLkupComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.salesperson = result.salesperson;
        console.log('results sales', this.salesperson);
        this.filterform.patchValue({
          salesperson: this.salesperson.name,
          spName: this.salesperson.name,
          spId: this.salesperson.id,
        });

        this.salespersonId = this.salesperson.id;

        console.log('Salespeope', this.salespersonId);
      }
      this.executeSalesPersonFilter();
    });
  }else{
    this.executeSalesPersonFilter();
  }}

private executeSalesPersonFilter(){
      this.isLoading = true;

      this.startDt = this.datePipe.transform(
        this.filterform.value.startDt,
        'yyyy-MM-dd'
      );
      this.endDte = this.datePipe.transform(
        this.filterform.value.endDte,
        'yyyy-MM-dd'
      );

      this.subscription = this.salesService
        .getBySalesPerson(this.salespersonId, this.startDt, this.endDte)
        .subscribe({
          next: (res: any) => {
            this.calculateTotals(res.entity);
            this.handleResponse(res);
          },
          error: (err) => this.handleError(err),
          complete: () => {
            this.isLoading = false;
          },
        });
    }

  filterByDate() {
    this.fromDate = this.datePipe.transform(
      this.filterform.value.startDate,
      'yyyy-MM-dd'
    );
    this.toDate = this.datePipe.transform(
      this.filterform.value.endDate,
      'yyyy-MM-dd'
    );
    this.isLoading = true;

    console.log('From Date:', this.fromDate, 'To Date:', this.toDate);
    this.salesService.getByDateRange(this.fromDate, this.toDate).subscribe({
      next: (res: any) => {
        this.calculateTotals(res.entity);
        this.handleResponse(res);
      },
      error: (err) => this.handleError(err),
      complete: () => {},
    });
  }

  editCall(data: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '60%';
    dialogConfig.data = {
      sale: data,
    };

    const dialogRef = this.dialog.open(UpdateSalesComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((res) => {
      this.getData();
    });
  }

  deleteCall(data: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '40%';
    dialogConfig.data = {
      sale: data,
    };
    const dialogRef = this.dialog.open(DeleteSalesComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((res) => {
      if (this.selectedFilter === 'dateRange') {
        this.filterByDate(); 
      } else if (this.selectedFilter === 'Customer&DateRange') {
        this.filterByCustomer(true);
      } else {
        this.getData(); 
      }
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

  viewSaleDetails(row: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '60%';
    dialogConfig.data = {
      sales: row,
    };

    const dialogRef = this.dialog.open(ViewSalesComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((res) => {
      this.getData();
    });
  }

  onRefresh() {
    this.filterform.reset();

    this.filterBy = '';

    if (this.filter) {
      this.filter.nativeElement.value = '';
    }

    this.getData();
  }
}