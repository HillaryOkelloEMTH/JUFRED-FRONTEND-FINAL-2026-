import { Component, Inject, OnInit } from '@angular/core';
import { ApproveRequestComponent } from '../approve-request/approve-request.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { WarehouseService } from '../warehouse.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-request-dialog',
  templateUrl: './request-dialog.component.html',
  styleUrls: ['./request-dialog.component.sass']
})
export class RequestDialogComponent implements OnInit {

  id: any
  isloading: boolean = false

  subscription: Subscription

  constructor(
    public dialogRef: MatDialogRef<ApproveRequestComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private snackbar: SnackbarService,
    private warehouseService: WarehouseService
  ) { }

  ngOnInit(): void {
    this.id = this.data.Id;
    console.log(this.id)
  }

  onApprove() {
    this.isloading = true;
    this.subscription = this.warehouseService.approveRequest(this.id).subscribe({
      next: (res) => {
        this.isloading = false;
        const successMessage = res.message;
        this.snackbar.showNotification("snackbar-success", successMessage);
        this.dialogRef.close();
      },
      error: (err) => {
        this.isloading = false;
        this.snackbar.showNotification("snackbar-danger", err);
        this.dialogRef.close();
      }
    });
  }
  
  onCancel(){
    this.dialogRef.close()
  }

}

