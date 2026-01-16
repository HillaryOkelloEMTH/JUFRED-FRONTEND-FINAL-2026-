import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardTabsComponent } from './dashboard-tabs/dashboard-tabs.component';

const routes: Routes = [{path: '', component: DashboardTabsComponent}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
