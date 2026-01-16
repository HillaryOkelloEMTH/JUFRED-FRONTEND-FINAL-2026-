import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators,FormArray } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef, MatDialogConfig} from '@angular/material/dialog';
import { SalesManagementComponent } from '../../sales-management/sales-management.component';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { SalesService } from '../../sales.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-update-sales',
  templateUrl: './update-sales.component.html',
  styleUrls: ['./update-sales.component.sass']
})
export class UpdateSalesComponent implements OnInit {

  saleUpdateForm: FormGroup
  pLoading: boolean = false
  isLoading: boolean = false
  subscription: Subscription
  item: number[] = [];
  itemIds: number[] = [];
  itemCodes: string[] = [];
  saleItems:any[] = [];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<SalesManagementComponent>,
    private dialog: MatDialog,
    private salesService: SalesService,
    private snackbar: SnackbarService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit(): void {
    console.log("These are sale details for upload", this.data.sale),
      this.saleUpdateForm = this.fb.group({
        amount: ['', [Validators.required]],
        items: this.fb.array([])
      });
      this.fetchSaleItems(this.data.sale.id);
  }

  fetchSaleItems(saleId:number):void{
    this.salesService.getDetails(saleId).subscribe({
    next: (res:any) => {
        console.log('Fetched sale items:', res);
        const saleItems = res.entity || [];

        this.item = saleItems.map(item => item.item);
        this.itemCodes = saleItems.map(item => item.itemCode)
        this.itemIds = saleItems.map(item => item.id)
        console.log('item',this.item,this.itemCodes,this.itemIds)

        const totalAmt = saleItems.reduce((acc,item) => acc + item.amt,0);
        this.saleUpdateForm.patchValue({amount: totalAmt});

        const itemsFormArray = this.saleUpdateForm.get('items') as FormArray;
        saleItems.forEach(item => {
          itemsFormArray.push(this.fb.group({
            itemName: [{value:item.item, disabled:true}, [Validators.required]], 
            itemId: [item.id, [Validators.required]],  
            quantity: [item.qty, [Validators.required]],         
          }));          
        });
      },
     error: (err) => {
       console.error("Error fetching sale items:",err);
       this.snackbar.showNotification('snackbar-danger', err) 
      }
   });
  }

  get items(): FormArray {
    return this.saleUpdateForm.get('items') as FormArray;
  }

  onSubmit() {
    console.log("Sale Details Update", this.saleUpdateForm.value)
    this.isLoading = true

    const saleId = this.data.sale.id; 
    const amount = this.saleUpdateForm.get('amount')?.value;
    const itemsArray = this.saleUpdateForm.get('items')?.value.map((item:any) => ({
      itemId: item.itemId,
      quantity: item.quantity
    }));

    this.subscription = this.salesService.updateSale(saleId,amount, itemsArray).subscribe({
      next: (res:any) => {
        this.isLoading = false
        this.snackbar.showNotification("snackbar-success", res.message);
        this.dialogRef.close();
      },
     error: (err) => {
        this.isLoading = false
        this.snackbar.showNotification("snackbar-danger", err);
        this.dialogRef.close();
      }
  })
  }

  onCancel() {
    this.dialogRef.close()
  }

}

