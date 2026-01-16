import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatMenuTrigger } from '@angular/material/menu';
import { Subscription } from 'rxjs';
import { SnackbarService } from 'src/app/shared/snackbar.service';
import { DatePipe } from '@angular/common'
import { DashboardService } from '../dashboard.service';
@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.sass']
})
export class MainComponent implements OnInit {
todaySalesAmount: number = 0;
todayRevenueAmount: number = 0;
todayPaidAmount:number = 0;
todayCreditAmount: number =0;
topProduct: { name: string, amount: number } = { name: '', amount: 0 };
topCategory: {category: string, amount:number} = {category: '', amount:0}

weeklySalesAmount: number = 0;
weeklyRevenueAmount: number = 0;
weeklyPaidAmount:number = 0;
weeklyCreditAmount: number =0;

  subscription!: Subscription;
  displayedColumns: string[] = [
    'name',
    'amount'
  ]

  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild('filter', { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: '0px', y: '0px' };

  filterBy: string = '';
  data: any;
  isdata: boolean = false;
  isLoading: boolean = false;

topSalespersons: any;

  constructor(
    private fb: FormBuilder,
    private snackBar: SnackbarService,
    private datePipe: DatePipe,
    private dashboardService: DashboardService,

  ) {}


  ngOnInit(): void {
    this.getDailyStats();
    this.getSpStats()
   }

   getDailyStats(): void {
    this.isLoading = true;
      
    this.dashboardService.getTodayStats().subscribe({
      next: (res: any) => {
        if (res && res.entity) { 
          this.isLoading = false;
          this.todayRevenueAmount = res.entity.today.revenue; 
          this.weeklyRevenueAmount = res.entity.weekly.revenue;
          this.todaySalesAmount = res.entity.today.count; 
          this.weeklySalesAmount = res.entity.weekly.count;
          this.todayPaidAmount = res.entity.today.paid; 
          this.weeklyPaidAmount = res.entity.weekly.paid;
          this.todayCreditAmount = res.entity.today.credit; 
          this.weeklyCreditAmount = res.entity.weekly.credit;
          this.topProduct = res.entity.top_product;
          this.topCategory = res.entity.top_category;
          console.log('stats',this.todayRevenueAmount)
          this.snackBar.showNotification('snackbar-success', res.message);
        } else {
          this.isLoading = false;
          this.snackBar.showNotification('snackbar-danger', res.message);
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.snackBar.showNotification('snackbar-danger', err);
      },
      complete: () => {
        console.log("Daily stats fetch complete.");
      }
    });
  }

  getSpStats(): void {
    this.isLoading = true;
    
    this.dashboardService.getRepStats().subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res && res.entity) {
    
          this.topSalespersons = res.entity.map((salesperson: any) => {
            return {
              name: salesperson.rep,
              revenue: salesperson.revenue 
            };
          });
  
          this.topSalespersons.sort((a, b) => b.revenue - a.revenue); 

          this.snackBar.showNotification('snackbar-success',res.message );
        } else {
          this.snackBar.showNotification('snackbar-danger', res.message);
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Error fetching salesperson data:', err);
        this.snackBar.showNotification('snackbar-danger', err);
      },
      complete: () => {
        console.log("Salesperson stats fetch complete.");
      }
    });
  }
  
}