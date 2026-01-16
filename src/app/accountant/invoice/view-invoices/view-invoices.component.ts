import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { InvoiceService } from '../invoice.service';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Subscription } from 'rxjs';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ConfirmPaymentComponent } from '../confirm-payment/confirm-payment.component';
import { ViewInvoiceItemsComponent } from '../view-invoice-items/view-invoice-items.component';
import { FormBuilder } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { CustomerLkupComponent } from '../../lookups/customer-lkup/customer-lkup.component';

@Component({
  selector: 'app-view-invoices',
  templateUrl: './view-invoices.component.html',
  styleUrls: ['./view-invoices.component.sass'],
  providers: [DatePipe]
})
export class ViewInvoicesComponent implements OnInit {

  displayedColumns: string[]=[
    'id',
    'invoiceNo',
    'description',
    'amount',
    'customerCode',
    'date',
    'paid',
    'view items'   
  ]

  dataSource!: MatTableDataSource<any>;
  data: any;
  filterBy: string = '';
  subscription!: Subscription;
  isdata: boolean = false;
  isLoading:boolean = false;
  customers: any [] = []
  salesPersonId: any;
  fromDate: string;
  toDate: string;
  selectedFilter: string = '';
  customerCode: any;
  salesperson: any;
  salespersonId: any;
  from: string;
  to: string;
  startDt: any;
  endDte: any;
  
  filterform: any;
  snackBar: any;
  
  constructor(
    private invoiceService: InvoiceService,
    private snackbar: SnackbarService,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private datePipe: DatePipe
  ) { }

  
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild("filter", { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: "0px", y: "0px" };

  ngOnInit(): void {
    this.getData()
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
  }


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getData(){
    const today = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
    this.isLoading = true;
    this.subscription = this.invoiceService.getInvoices().subscribe({
      next:(res) => {
        this.data = res;
        console.log('invoces', this.data)
          if (this.data.entity.length > 0) {
            this.isLoading = false;
            this.isdata = true;
            // Binding with the datasource
            this.dataSource = new MatTableDataSource(this.data.entity);
            this.dataSource.paginator = this.paginator;
            this.dataSource.sort = this.sort;
          } else {
            this.isLoading = false;
            this.dataSource = new MatTableDataSource<any>(this.data);
          }
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Error fetching customer data:', err);
          this.isdata = false;
        }
    })
  }


  confirmPaymentStatus(invoice:any){
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false
    dialogConfig.autoFocus = true
    dialogConfig.width = "60%"
    dialogConfig.data = {
      invoice: invoice
    }

    console.log('ghg', invoice)

    const dialogRef = this.dialog.open(ConfirmPaymentComponent, dialogConfig)
    dialogRef.afterClosed().subscribe((res)=> {
      this.getData()
    })
  }

  viewItems(invoice:any){
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false
    dialogConfig.autoFocus = true
    dialogConfig.width = "60%"
    dialogConfig.data = {
      invoice: invoice
    }

    console.log('ghg', invoice)

    const dialogRef = this.dialog.open(ViewInvoiceItemsComponent, dialogConfig)
    dialogRef.afterClosed().subscribe((res)=> {
      this.getData()
    })
  }
  onFilterChange(filter: string) {
    this.selectedFilter = filter;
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

      this.subscription = this.invoiceService
        .getByCustomerCode(this.customerCode, this.from, this.to)
        .subscribe({
          next: (res: any) => this.handleResponse(res),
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
    this.invoiceService.getByDateRange(this.fromDate, this.toDate).subscribe({
      next: (res: any) => this.handleResponse(res),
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

}
