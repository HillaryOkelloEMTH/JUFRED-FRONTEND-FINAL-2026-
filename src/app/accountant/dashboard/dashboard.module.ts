import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { ComponentsModule } from 'src/app/shared/components/components.module';
import { MainComponent } from './main/main.component';
import { SharedModule } from 'src/app/shared/shared.module';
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
import { ChartsModule as chartjsModule, ChartsModule } from "ng2-charts";
import { DashboardTabsComponent } from './dashboard-tabs/dashboard-tabs.component';
import { SubMainComponent } from './sub-main/sub-main.component';
import { MatTabsModule } from '@angular/material/tabs';
import { YearlySalesComponent } from './components/yearly-sales/yearly-sales.component';
import { MonthlySalesComponent } from './components/monthly-sales/monthly-sales.component';
import { DailysalesLinechartComponent } from './components/dailysales-linechart/dailysales-linechart.component';
import { NgApexchartsModule } from "ng-apexcharts";

@NgModule({
  declarations: [
    MainComponent,
    DashboardTabsComponent,
    SubMainComponent,
    YearlySalesComponent,
    MonthlySalesComponent,
    DailysalesLinechartComponent,
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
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
    ChartsModule,
    MatTabsModule,
    NgApexchartsModule
  ]
  
})
export class DashboardModule { }
