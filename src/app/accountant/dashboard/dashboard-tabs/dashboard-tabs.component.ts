import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-tabs',
  templateUrl: './dashboard-tabs.component.html',
  styleUrls: ['./dashboard-tabs.component.sass']
})
export class DashboardTabsComponent implements OnInit {

  index: any = 0
  constructor(
    private router: Router, 
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onTabChange(event: any) {
    this.index = event.index;
    console.log("index is ", this.index)
  }

}
