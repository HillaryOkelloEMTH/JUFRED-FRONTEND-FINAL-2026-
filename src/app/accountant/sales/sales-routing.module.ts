import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SalesTabsComponent } from './sales-tabs/sales-tabs.component';
import { ViewSalesComponent } from './forms/view-sales/view-sales.component';

const routes: Routes = [
  {
    path: "",
    redirectTo: "main",
    pathMatch: "full",
  },
  {
    path: "main",
    component: SalesTabsComponent,
  },
  {
    path: 'sales-details/:id',
    component: ViewSalesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SalesRoutingModule { }
