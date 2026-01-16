import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ViewInvoicesComponent } from '../view-invoices/view-invoices.component';
import { InvoiceService } from '../invoice.service';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';


@Component({
  selector: 'app-view-invoice-items',
  templateUrl: './view-invoice-items.component.html',
  styleUrls: ['./view-invoice-items.component.sass']
})
export class ViewInvoiceItemsComponent implements OnInit {

  
  displayedColumns: string[] = [
    'id',
    'quantity',
    'name',
    'unit',
    'price'
  ]

  dataSource!: MatTableDataSource<any>;
  isLoading: boolean = false
  isdata: boolean = false
  subscription: Subscription
  invoice: any;
  
  constructor(
    public dialogRef: MatDialogRef<ViewInvoicesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private snackbar: SnackbarService,
    private invoiceService: InvoiceService
   ) 
   { }

    @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
    @ViewChild(MatSort, { static: true }) sort: MatSort;
    

  ngOnInit(): void {
    this.invoice = this.data.invoice .id;
    console.log(this.invoice)
    this.getData()
    
  }

  getData(){
    this.isLoading = true
    const id = this.invoice
    this.subscription = this.invoiceService.getInvoiceItems(id).subscribe({
      next:(res) => {
        this.data = res;
        console.log('items of invoice',this.data)
        if(this.data.entity.length > 0){
          this.isLoading =false;
          this.isdata = true;
          this.dataSource = new MatTableDataSource(this.data.entity);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        }
        else{
          this.isLoading = false;
          console.error('Error fetching item data:')
        }
      },
        error:(err) => {
          this.isLoading = false;
          console.error('Error fetching customer data:', err);
          this.isdata = false;
        }
      })
    }
  

    applyFilter(event: Event): void {
      const filterValue = (event.target as HTMLInputElement).value;
      this.dataSource.filter = filterValue.trim().toLowerCase();
    
      if (this.dataSource.paginator) {
        this.dataSource.paginator.firstPage();
      }
    }

}
