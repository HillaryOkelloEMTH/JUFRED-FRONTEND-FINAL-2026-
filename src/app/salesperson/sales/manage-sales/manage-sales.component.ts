import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { SalesService } from '../sales.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AddSalesComponent } from '../forms/add-sales/add-sales.component';
import { UpdateSalesComponent } from '../forms/update-sales/update-sales.component';
import { Subscription } from 'rxjs';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { DatePipe } from '@angular/common';
import { CustomerLkupComponent } from 'src/app/accountant/lookups/customer-lkup/customer-lkup.component';
import { SalespersonLkupComponent } from 'src/app/accountant/lookups/salesperson-lkup/salesperson-lkup.component';

@Component({
  selector: 'app-manage-sales',
  templateUrl: './manage-sales.component.html',
  styleUrls: ['./manage-sales.component.sass']
})
export class ManageSalesComponent implements OnInit {

  selectedFilter: string = '';
  subscription!: Subscription;
  filterform: FormGroup
  selected = "";

  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild("filter", { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: "0px", y: "0px" };

  data: any;
  isdata: boolean = false;
  isLoading: boolean = false;

  displayedColumns: string[] = [
    'id',
    "saleDate",
    'customerName',
    'totalAmt',
    'paymentMode', 
    'isPaid',
    "code",   
    'createdBy',   
  ];
  fromDate: string;
  toDate: string;
  customers: any;
  customerCode: any;
  salesperson: any;
  salespersonId: any;

  constructor(
    private fb: FormBuilder, private salesService: SalesService,
    private dialog: MatDialog,
    private snackBar: SnackbarService,
    private datePipe: DatePipe
  ) { }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  ngOnInit(): void {
    this.filterform = this.fb.group({
      startDate: [""],
      endDate: [""],
      customer: [""],
      salesperson: [""]
    })

    this.getData()
  }

onFilterChange(filter: string){
  this.selectedFilter = filter;
}

  getData() {
    const today = this.datePipe.transform(new Date(),'yyyy-MM-dd');
   
    this.selected = ""
    this.isLoading = true
    this.isdata = false
    this.salesService.fetchByDate(today).subscribe({
      next: (res:any) => {
      this.data = res

      this.isLoading = false
      if (res.entity && res.entity.length > 0) {
        this.isdata = true
        // Binding with the datasource
        this.dataSource = new MatTableDataSource(res.entity);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;

      } else {
        this.isLoading = false
        this.isdata = false
        this.dataSource = new MatTableDataSource<any>(this.data);
      }

    }, error: (err)=>  {
        this.isLoading = false
        this.isdata = false
        this.dataSource = new MatTableDataSource<any>(this.data);
    }
  })
  }

  addCall() {
    const dialogConfig = new MatDialogConfig()
    dialogConfig.disableClose = false
    dialogConfig.autoFocus = true
    dialogConfig.width = "1000px"
    dialogConfig.data = {
      price: ""
    }

    const dialogRef = this.dialog.open(AddSalesComponent, dialogConfig)
    dialogRef.afterClosed().subscribe((res)=> {
       this.getData()
    })
  }


  filterByCustomer() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = "60%";
    
    const dialogRef = this.dialog.open(CustomerLkupComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.customers = result.customers;
        console.log('customers', this.customers);
  
        const customerNames = this.customers.map((customer: any) => customer.name).join(', ');
        const customerCodes = this.customers.map((customer: any) => customer.code).join(', ');
  
        this.filterform.patchValue({
          customer: customerNames, 
          customerCode: customerCodes  
        });
  
        this.customerCode = customerCodes;
        console.log('Selected customer code:', this.customerCode);
      }
    

    this.isLoading = true

    const approvalValue = this.filterform.get('approval')?.value;

    this.subscription = this.salesService.getByApproval(approvalValue)
      .subscribe({
        next:(res:any) => this.handleResponse(res),
        error: (err) => this.handleError(err),
       complete: () => {this.isLoading = false;}
      });
    });
  }

  filterBySalesperson() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = "60%";
    dialogConfig.data = {
     
    };
  
    const dialogRef = this.dialog.open(SalespersonLkupComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.salesperson = result.salesperson;
        console.log ('results sales',this.salesperson)
        this.filterform.patchValue({
          salesperson: this.salesperson.name,
          spName: this.salesperson.name,
          spId: this.salesperson.id
        });

        this.salespersonId = this.salesperson.id
          
          console.log ('Salespeope',this.salespersonId)
      }
   
    this.isLoading = true

    const approvalValue = this.filterform.get('approval')?.value;

    this.subscription = this.salesService.getByApproval(approvalValue)
      .subscribe({
        next:(res:any) => this.handleResponse(res),
        error: (err) => this.handleError(err),
       complete: () => {this.isLoading = false;}
      });
    });
  }

  filterByDate() {
    this.fromDate = this.datePipe.transform(this.filterform.value.startDate, 'yyyy-MM-dd');
    this.toDate = this.datePipe.transform(this.filterform.value.endDate, 'yyyy-MM-dd');
    this.isLoading = true;
  
    console.log(this.fromDate,this.toDate);
    this.salesService.getByDateRange(this.fromDate,this.toDate).subscribe({
      next: (res: any) => this.handleResponse(res),
      error: (err) => this.handleError(err),
      complete: () => {}
    });
  }

  editCall(data: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false
    dialogConfig.autoFocus = true
    dialogConfig.width = "60%"
    dialogConfig.data = {
      price: data
    }

    const dialogRef = this.dialog.open(UpdateSalesComponent, dialogConfig)
    dialogRef.afterClosed().subscribe((res)=> {
      this.getData()
    })
  }

  private handleResponse(res: any): void {
    this.isLoading = false;
    if (res.entity && res.entity.length > 0) {
      this.data = true;
      console.log("Data retrieved is:", res);
  
      this.dataSource = new MatTableDataSource(res.entity);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    } else {
      this.data = false;
      this.dataSource = new MatTableDataSource(null);
    }
  }
  
  private handleError(err: any): void {
    this.isLoading = false;
    this.data = false;
    console.log("Caught error is:", err);
    this.snackBar.showNotification('snackbar-danger', err);
  }

}


