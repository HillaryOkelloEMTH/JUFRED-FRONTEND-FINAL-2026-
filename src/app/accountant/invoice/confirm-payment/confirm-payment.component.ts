import { Component, Inject, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { ViewInvoicesComponent } from '../view-invoices/view-invoices.component';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { InvoiceService } from '../invoice.service';

@Component({
  selector: 'app-confirm-payment',
  templateUrl: './confirm-payment.component.html',
  styleUrls: ['./confirm-payment.component.sass']
})
export class ConfirmPaymentComponent implements OnInit {

  invoice: any
  isloading: boolean = false

  subscription: Subscription

  constructor(
    public dialogRef: MatDialogRef<ViewInvoicesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private snackbar: SnackbarService,
    private invoiceService: InvoiceService
  ) { }

  ngOnInit(): void {
    this.invoice = this.data.invoice .id;
    console.log(this.invoice)
  }

  onApprove() {
    this.isloading = true;
    this.subscription = this.invoiceService.approvePaymentStatus(this.invoice).subscribe({
      next: (res) => {
        this.isloading = false;
        const successMessage = res.message;
        this.snackbar.showNotification("snackbar-success", successMessage);
        this.dialogRef.close();
      },
      error: (err) => {
        this.isloading = false;
        const errorMessage = err.message;
        this.snackbar.showNotification("snackbar-danger", errorMessage);
        this.dialogRef.close();
      }
    });
  }
  
  onCancel(){
    this.dialogRef.close()
  }


}
