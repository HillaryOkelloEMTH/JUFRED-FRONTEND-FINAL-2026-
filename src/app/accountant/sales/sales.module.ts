import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SalesRoutingModule } from './sales-routing.module';
import { SalesManagementComponent } from './sales-management/sales-management.component';
import { ViewSalesComponent } from './forms/view-sales/view-sales.component';
import { DeleteSalesComponent } from './forms/delete-sales/delete-sales.component';
import { UpdateSalesComponent } from './forms/update-sales/update-sales.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ComponentsModule } from 'src/app/shared/components/components.module';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableExporterModule } from 'mat-table-exporter';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { SalesTabsComponent } from './sales-tabs/sales-tabs.component';
import { PaymentsManagementComponent } from './payments-management/payments-management.component';
import { MatTabsModule } from '@angular/material/tabs';
import { AddPaymentsComponent } from './forms/add-payments/add-payments.component';

@NgModule({
  declarations: [
    SalesManagementComponent,
    ViewSalesComponent,
    DeleteSalesComponent,
    UpdateSalesComponent,
    SalesTabsComponent,
    PaymentsManagementComponent,
    AddPaymentsComponent,
   ],
  imports: [
    CommonModule,
    SalesRoutingModule,
    SharedModule,
    ComponentsModule,
    MatPaginatorModule,
    MatTableExporterModule,
    MatIconModule,
    MatCardModule,
    MatTableModule,
    MatSortModule,
    MatDialogModule,
    MatDatepickerModule,
    MatSelectModule,
    MatProgressBarModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatTabsModule
  ]
})
export class SalesModule { }
