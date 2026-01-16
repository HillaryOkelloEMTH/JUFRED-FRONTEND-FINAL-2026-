import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LookupsRoutingModule } from './lookups-routing.module';
import { WarehouseLkupComponent } from './warehouse-lkup/warehouse-lkup.component';
import { MaterialModule } from 'src/app/shared/material.module';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { SkuLkupComponent } from './sku-lkup/sku-lkup.component';
import { UserLkupComponent } from './user-lkup/user-lkup.component';
import { SalespersonLkupComponent } from './salesperson-lkup/salesperson-lkup.component';
import { CustomerLkupComponent } from './customer-lkup/customer-lkup.component';
import { CustomerlkNochkbxComponent } from './customerlk-nochkbx/customerlk-nochkbx.component';
import { SaleDetailsLkupComponent } from './sale-details-lkup/sale-details-lkup.component';


@NgModule({
  declarations: [
    WarehouseLkupComponent,
    SkuLkupComponent,
    UserLkupComponent,
    SalespersonLkupComponent,
    CustomerLkupComponent,
    CustomerlkNochkbxComponent,
    SaleDetailsLkupComponent

  ],
  imports: [
    CommonModule,
    LookupsRoutingModule,
    MaterialModule,
    FormsModule,  
    ReactiveFormsModule
  ]
})
export class LookupsModule { }
