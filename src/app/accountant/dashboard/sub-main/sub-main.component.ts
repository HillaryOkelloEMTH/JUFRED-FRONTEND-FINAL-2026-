import { Component, OnInit } from "@angular/core";
import { Subscription } from "rxjs";
import { DashboardService } from "../dashboard.service";
import { ChartOptions, ChartType } from 'chart.js';
import { Label } from 'ng2-charts';
import { FormBuilder, FormGroup } from "@angular/forms";
import { SnackbarService } from "src/app/shared/snackbar.service";

@Component({
  selector: 'app-sub-main',
  templateUrl: './sub-main.component.html',
  styleUrls: ['./sub-main.component.sass']
})
export class SubMainComponent implements OnInit {

  chartDispType: any = [2023, 2024, 2025, 2026, 2027];
  monthsArray: any = [
    { name: "January", value: 1 },
    { name: "February", value : 2 },
    { name: "March", value: 3 },
    { name: "April", value: 4 },
    { name: "May", value: 5 },
    { name: "June", value: 6 },
    { name: "July", value: 7 },
    { name: "August", value: 8 },
    { name: "September", value: 9 },
    { name: "October", value: 10 },
    { name: "November", value: 11  },
    { name: "December", value: 12 },
  ];

  currentYear = new Date().getFullYear();
  currentMonth = this.monthsArray[new Date().getMonth()];
  pieChartLabels: Label[] = ['Cash', 'Credit', 'M-Pesa', 'Cheque'];
  pieChartData: number[] = [0,0,0,0];
  pieChartType: ChartType = 'pie';
  pieChartColors: string[] = ['#FFB6C1', '#ADD8E6', '#90EE90', '#FFD700'];
  pieChartOptions: ChartOptions =  {
    responsive:true,
    plugins: {
      legend:{
        Position: 'top',
      },
    },
    elements: {
      arc: {
        backgroundColor: this.pieChartColors, 
      },
    },
  };

  users: any = 0;
  teams: any = 0;
  departments: any = 0;
  subsidiaries: any = 0;
  meetingCategories: any = 0;
  actionTypes: any = 0;

  data: any;
  subscription!: Subscription;
  loaded: boolean = false;
  isdata:boolean=false;
  isLoading: boolean = false;

  quantity: any = 0.0;
  amount: any = 0.0;
  farmers: any = 0
  count: any = 0
  delivery: any = 0.0
  paymentModeForm: FormGroup;

  constructor(private dashboardService: DashboardService,
    private fb: FormBuilder,
    private snackBar: SnackbarService,
  ) {
  }

  ngOnInit() {
    this.paymentModeForm = this.fb.group({
      year: [this.currentYear],
      month: [this.currentMonth.value],
    })
    this.getPaymentMode()
    };

    onSelectYear(event: any){
      this.getPaymentMode();
    }
  
    onSelectMonth(event: any){
      this.getPaymentMode();
    }
        
    getPaymentMode() {
      this.isLoading = true;
    
      this.dashboardService.getPaymentModeData(this.paymentModeForm.value.month, this.paymentModeForm.value.year)
        .subscribe({
          next: (res: any) => {
        
            const modeMap = { 'CASH': 0, 'CREDIT': 1, 'MPESA': 2, 'CHEQUE': 3 };
      
            this.pieChartData = [0, 0, 0, 0];
    
            res.entity.forEach((record: any) => {
              if (modeMap[record.mode] !== undefined) {
                this.pieChartData[modeMap[record.mode]] = record.amount;
              }
            });
    
           this.snackBar.showNotification('snackbar-success', res.message);
            this.isLoading = false;
          },
          error: (err) => {
            this.isLoading = false;
            this.snackBar.showNotification('snackbar-danger', err);
          }
        });
    }
    

   }

 
  

