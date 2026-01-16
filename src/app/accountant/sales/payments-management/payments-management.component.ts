import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { SalesService } from '../sales.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AddPaymentsComponent } from '../forms/add-payments/add-payments.component';
import { DatePipe } from '@angular/common';
import { CustomerLkupComponent } from '../../lookups/customer-lkup/customer-lkup.component';
import { SnackbarService } from 'src/app/shared/snackbar.service';

@Component({
  selector: 'app-payments-management',
  templateUrl: './payments-management.component.html',
  styleUrls: ['./payments-management.component.sass'],
})
export class PaymentsManagementComponent implements OnInit {
  filterform: FormGroup;
  selected = '';

  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild('filter', { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: '0px', y: '0px' };

  selectedFilter: string = '';
  filterBy: string = '';
  data: any;
  isdata: boolean = false;
  isLoading: boolean = false;
  customers:any;
  customerCode:any;
  from:string;
  to:string;
  subscription

  displayedColumns: string[] = [
    'id',
    'customer',
    'amount', 
    'paymentMode',
    'date',    
    'saleCode',
    'description',  
     ];
  fromDate: string;
  toDate: string;

  constructor(
    private fb: FormBuilder,
    private salesService: SalesService,
    private dialog: MatDialog,
    private datePipe: DatePipe,
    private snackBar: SnackbarService,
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
      startDt: [''],
      endDte: [''],
    });

    this.getData();
  }

  onFilterChange(filter: string) {
    this.selectedFilter = filter;
  }

  getData() {
    const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');

    this.selected = '';
    this.isLoading = true;
    this.isdata = false;
    this.salesService.getPayment(today, today).subscribe({
      next: (res: any) => {
        this.data = res;

        this.isLoading = false;
        if (res.entity && res.entity.length > 0) {
          this.isdata = true;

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

  addCall() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '1000px';
    dialogConfig.data = {
      price: '',
    };

    const dialogRef = this.dialog.open(AddPaymentsComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((res) => {
      this.getData();
    });
  }

  filterByCustomer() {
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
      this.isLoading = true;
  
      this.from = this.datePipe.transform(
        this.filterform.value.from,
        'yyyy-MM-dd'
      );
      this.to = this.datePipe.transform(this.filterform.value.to, 'yyyy-MM-dd');
    
      this.subscription = this.salesService
        .getByCustomer(this.from, this.to,this.customerCode)
        .subscribe({
          next: (res: any) => {
                this.handleResponse(res);
          },
          error: (err) => this.handleError(err),
          complete: () => {
            this.isLoading = false;
          },
        });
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
    this.salesService.getPayment(this.fromDate, this.toDate).subscribe({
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
  
  onRefresh() {
    this.filterform.reset();

    this.filterBy = '';

    if (this.filter) {
      this.filter.nativeElement.value = '';
    }

    this.dataSource.filter = '';

    this.getData();
  }

}
