import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SalesService } from '../../sales.service';
import { Subscription } from 'rxjs';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { PaymentsManagementComponent } from '../../payments-management/payments-management.component';
import { DatePipe } from '@angular/common'; 
import { paymentArray } from 'src/app/core/models/paymentMethods';
import { SaleDetailsLkupComponent } from 'src/app/accountant/lookups/sale-details-lkup/sale-details-lkup.component';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatMenuTrigger } from '@angular/material/menu';
@Component({
  selector: 'app-add-payments',
  templateUrl: './add-payments.component.html',
  styleUrls: ['./add-payments.component.sass']
})
export class AddPaymentsComponent implements OnInit {

  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator, {static:true}) paginator:MatPaginator;
  @ViewChild(MatSort, {static:true}) sort:MatSort;
  @ViewChild('filter', {static:true}) filter:ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu:MatMenuTrigger;
  contextMenuPosition = {x: '0px', y: '0px'};

  selectedSkuCode: any;
  sku:any;
  filterForm:FormGroup;
  paymentsRegistrationForm: FormGroup;
  subscription!: Subscription;
  isLoading: boolean = false
  pLoading: boolean = false
  payments = paymentArray;
  sales: any;
  startDate: string;
  endDate: string;
  salesCode: any;
  
  constructor(
    private dialog: MatDialog,
    private datePipe: DatePipe,
    private fb: FormBuilder,
    private snackBar: SnackbarService,
    private salesService:SalesService,
    public dialogRef: MatDialogRef<PaymentsManagementComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
 
    this.paymentsRegistrationForm = this.fb.group({
      amount: ['', [Validators.required]],
      description: ['', [Validators.required]],
      paymentMode: ['', [Validators.required]],
      saleDetails: ['', [Validators.required]],
      date:  [`${this.datePipe.transform(new Date(), 'yyyy-MM-dd', 'EAT')}`, [Validators.required]],
       });

        }

  
  selectSaleDetails() {

    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '60%';
    dialogConfig.data = {};

    const dialogRef = this.dialog.open(SaleDetailsLkupComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.sales = result.sales;
        console.log('results sales', this.sales);
        this.paymentsRegistrationForm.patchValue({
          saleDetails: this.sales.name,
              });

        this.salesCode = this.sales.code;

        console.log('Sales', this.salesCode);
      }
    });
  }
     
  onSubmit() {
     this.isLoading = true

    const submitData = {
      amount: this.paymentsRegistrationForm.value.amount,
      description:  this.paymentsRegistrationForm.value.description,
      paymentMode: this.paymentsRegistrationForm.value.paymentMode,
      saleCode: this.salesCode,
      date: this.paymentsRegistrationForm.value.date,
       }

    this.subscription = this.salesService.addPayment(submitData)
      .subscribe({
        next:(res:any) => {
        this.snackBar.showNotification('snackbar-success', res.message);
        this.isLoading = false;
        this.paymentsRegistrationForm.reset();
        this.dialogRef.close();
      },
       error: (err) => {
          this.isLoading = false;
          this.snackBar.showNotification('snackbar-danger', err);
      }
  })
  }

  close(){
    this.dialogRef.close();
  }


}

