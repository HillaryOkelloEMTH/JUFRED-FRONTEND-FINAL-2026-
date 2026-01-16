import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SalesService } from '../../sales.service';
import { Subscription } from 'rxjs';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { ManageSalesComponent } from '../../manage-sales/manage-sales.component';
import { DatePipe } from '@angular/common'; 
import { statusArray } from 'src/app/core/models/status';
import { SkuLkupComponent } from 'src/app/accountant/lookups/sku-lkup/sku-lkup.component';
import { CustomerlkNochkbxComponent } from 'src/app/accountant/lookups/customerlk-nochkbx/customerlk-nochkbx.component';
import { SalespersonLkupComponent } from 'src/app/accountant/lookups/salesperson-lkup/salesperson-lkup.component';

@Component({
  selector: 'app-add-sales',
  templateUrl: './add-sales.component.html',
  styleUrls: ['./add-sales.component.sass']
})
export class AddSalesComponent implements OnInit {

  selectedSkuCode: any;
  sku:any;
  salesRegistrationForm: FormGroup;
  subscription!: Subscription;
  isLoading: boolean = false
  pLoading: boolean = false
  statuses = statusArray;

  routes: any
  customer: any;
  selectedCustomer: any;
  sp: any;
  selectedSpId: any;
  customers: any;
  salesperson: any;
  salespersonId: any;
  selectedSkuId: any;
  customerCode: any;
 
  constructor(
    private dialog: MatDialog,
    private datePipe: DatePipe,
    private fb: FormBuilder,
    private snackBar: SnackbarService,
    private salesService: SalesService,
    public dialogRef: MatDialogRef<ManageSalesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
 
    this.salesRegistrationForm = this.fb.group({
      amount: ['', [Validators.required]],
      customerName: ['', [Validators.required]],
      paymentMode: ['', [Validators.required]],
      spName: ['', [Validators.required]],
      date:  [`${this.datePipe.transform(new Date(), 'yyyy-MM-dd', 'EAT')}`, [Validators.required]],
      items: this.fb.array([this.createItem()]) 
    });

  }

  createItem(): FormGroup {
    return this.fb.group({
      quantity: [0, [Validators.required]],
      skuCode: ['', [Validators.required]]
    });
  }

  get items(): FormArray {
    return this.salesRegistrationForm.get('items') as FormArray;
  }

  addItem(): void {
    const newItem = this.createItem();
    this.items.push(newItem);

    newItem.markAsUntouched();
    newItem.markAsPristine();
  }

  removeItem(index: number): void {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    }
  }
  
  selectSkuUnit() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = "60%";
    
    const dialogRef = this.dialog.open(SkuLkupComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.sku = result.sku;
  
        const lastItemIndex = this.items.length - 1; 
        this.items.at(lastItemIndex).patchValue({
          skuCode: this.sku.code,
          id: this.sku.id
        });
        this.selectedSkuId = this.sku.id;
      }
    });
  }
  
  selectSalespersonID() {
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
        this.salesRegistrationForm.patchValue({
          salesperson: this.salesperson.name,
          spName: this.salesperson.name,
          spId: this.salesperson.id
        });

        this.salespersonId = this.salesperson.id
          
          console.log ('Salespeope',this.salespersonId)
      }
    });
  }
  selectCustomerCode() {

    if (!this.salespersonId){
      this.snackBar.showNotification('snackbar-danger','Please select a salesperson first.');
      return;
    }
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = "60%";
    dialogConfig.data = {
      salespersonId: this.salespersonId,
      source: 'addSales' };
      console.log('spId',this.salespersonId)
    
    const dialogRef = this.dialog.open(CustomerlkNochkbxComponent, dialogConfig);
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.customer = result.customer;
        console.log('customers', this.customer);
  
        const customerNames = this.customer.name
        const customerCodes = this.customer.code
  
        this.salesRegistrationForm.patchValue({
          customerName: customerNames, 
          customerCode: customerCodes  
        });
  
        this.customerCode = customerCodes;
        console.log('Selected customer code:', this.customerCode);
      }
    });
  }
  

   
  onSubmit() {
     this.isLoading = true

    const submitData = {
      amount: this.salesRegistrationForm.value.amount,
      customerCode:  this.customerCode,
      paymentMode: this.salesRegistrationForm.value.paymentMode,
      spId: this.salespersonId,
      date: this.salesRegistrationForm.value.date,
      items: this.salesRegistrationForm.value.items
    }

    this.subscription = this.salesService.addSale(submitData)
      .subscribe({
        next:(res:any) => {
        this.snackBar.showNotification('snackbar-success', res.message);
        this.isLoading = false;
        this.salesRegistrationForm.reset();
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

