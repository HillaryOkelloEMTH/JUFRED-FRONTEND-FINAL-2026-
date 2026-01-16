import { Component, Inject, OnInit } from '@angular/core';
import { SalesManagementComponent } from '../../sales-management/sales-management.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { SalesService } from '../../sales.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-delete-sales',
  templateUrl: './delete-sales.component.html',
  styleUrls: ['./delete-sales.component.sass']
})
export class DeleteSalesComponent implements OnInit {

  sale: any
  isloading: boolean = false

  subscription: Subscription

  constructor(
    public dialogRef: MatDialogRef<SalesManagementComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private snackbar: SnackbarService,
    private salesService: SalesService
  ) { }

  ngOnInit(): void {
    this.sale = `Id: ${this.data.sale.id}, Code: ${this.data.sale.code}`;
  }

  onDelete(){
    this.subscription = this.salesService.deleteSale(this.data.sale.id).subscribe({
     next: (res:any)=> {
      this.isloading = true;
      this.dialogRef.close();
      this.snackbar.showNotification("snackbar-success", res.message);
    },
    error: (err)=> {
      this.isloading = false;
      this.snackbar.showNotification("snackbar-danger", err);
      this.dialogRef.close();
    }})
  }

  onCancel(){
    this.dialogRef.close()
  }

}
