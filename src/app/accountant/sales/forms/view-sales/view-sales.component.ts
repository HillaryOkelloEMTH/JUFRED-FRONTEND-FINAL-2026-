import {
  Component,
  ElementRef,
  Inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { SalesManagementComponent } from '../../sales-management/sales-management.component';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { MatMenuTrigger } from '@angular/material/menu';
import { SalesService } from '../../sales.service';

@Component({
  selector: 'app-view-sales',
  templateUrl: './view-sales.component.html',
  styleUrls: ['./view-sales.component.sass'],
})
export class ViewSalesComponent implements OnInit {
  displayedColumns: string[] = ['id', 'item', 'qty', 'unitPrice', 'amt'];

  saleCode: any;
  loading = false;
  isdata: boolean = false;

  dataSource!: MatTableDataSource<any>;
  saleId: any;

  constructor(
    private sales: SalesService,
    private snackbar: SnackbarService,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<SalesManagementComponent>,
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public row: any
  ) {}

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild('filter', { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: '0px', y: '0px' };

  ngOnInit(): void {
    this.saleCode = this.row.sales.code;
    this.getData();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getData() {
    this.loading = true;

    this.saleId = this.row.sales.id;
    console.log('saleId',this.saleId);

    this.sales.getDetails(this.saleId).subscribe({
      next: (res: any) => {
        if (res.entity && res.entity.length > 0) {
          this.loading = false;
          this.isdata = true;
          this.dataSource = new MatTableDataSource(res.entity);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        } else {
          this.isdata = false;
          this.loading = false;
          this.dataSource = new MatTableDataSource<any>(res);
        }
      },
      error: (err) => {
this.loading = false;
this.isdata = false;
      }
    });
  }

  onCancel() {
    this.dialogRef.close();
  }
}
