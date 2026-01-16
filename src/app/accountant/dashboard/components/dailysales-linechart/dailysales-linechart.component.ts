import { HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexYAxis,
  ApexStroke,
  ApexTooltip,
  ApexDataLabels,
  ApexLegend,
  ApexResponsive,
  ApexPlotOptions,
  ApexFill,
  ApexMarkers,
  ApexGrid,
  ApexTitleSubtitle,
} from 'ng-apexcharts';
import { takeUntil } from 'rxjs';
import { AnalyticsService } from 'src/app/data/services/analytics.service';
import { DashboardService } from '../../dashboard.service';
import { BaseComponent } from 'src/app/shared/components/base/base.component';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  dataLabels: ApexDataLabels;
  legend: ApexLegend;
  responsive: ApexResponsive[];
  plotOptions: ApexPlotOptions;
  fill: ApexFill;
  colors: string[];
  labels: string[];
  markers: ApexMarkers;
  grid: ApexGrid;
  title: ApexTitleSubtitle;
};

@Component({
  selector: 'app-dailysales-linechart',
  templateUrl: './dailysales-linechart.component.html',
  styleUrls: ['./dailysales-linechart.component.sass']
})
export class DailysalesLinechartComponent implements OnInit {

  public barChartOptions: Partial<ChartOptions>;
  public lineChartOptions: Partial<ChartOptions>;

  chartDispType: any = [2020, 2022, 2023, 2024, 2025];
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
  isLoading: boolean;
  currentYear = new Date().getFullYear();
  currentMonth = this.monthsArray[new Date().getMonth()];
  lineChartForm: FormGroup;

  constructor(
    private dialog: MatDialog,
    private fb: FormBuilder,
    private dashboardService: DashboardService,
  ) {
  }

  ngOnInit(): void {
    this.lineChartForm = this.createLineChartForm();
    
    this.getDailySales();
  }

  createLineChartForm() {
    return this.fb.group({
      year: [this.currentYear],
      month: [this.currentMonth.value],
    });
  }

  onSelectYear(event: any){
    this.getDailySales();
  }

  onSelectMonth(event: any){
    this.getDailySales();
  }

  getDailySales() {
    this.isLoading = true;
  console.log('data',this.lineChartForm.value.year, this.lineChartForm.value.month)
    let days: any[] = [];
    let amounts: any[] = [];
    let params;

    const daysInMonth = new Date(this.lineChartForm.value.year, this.lineChartForm.value.month, 0).getDate();
 
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
  
    params = new HttpParams()
      .set('year', this.lineChartForm.value.year)
      .set("month", this.lineChartForm.value.month);
  
    this.dashboardService.getDailySales(this.lineChartForm.value.month, this.lineChartForm.value.year).subscribe({
      next: (res:any)  => {
  
      if (res.entity.length > 0) {
        res.entity.forEach(item => {
          amounts.push(item.amt);
        });
        console.log('Amounts:', amounts);
      } else {
        amounts = [];
      }
  
      this.lineChartOptions = {
        series: [
          {
            name: "Sales",
            data: amounts,
          }
        ],
        chart: {
          height: 350,
          type: "line",
          foreColor: "#9aa0ac",
          dropShadow: {
            enabled: true,
            color: "#000",
            top: 18,
            left: 7,
            blur: 10,
            opacity: 0.2,
          },
          toolbar: {
            show: false,
          },
        },
        colors: ["#177147", "#397157", "#2D7152", "#22714D"],
        stroke: {
          curve: "smooth",
        },
        grid: {
          row: {
            colors: ["transparent", "transparent"],
            opacity: 0.5,
          },
        },
        markers: {
          size: 3,
        },
        xaxis: {
          categories: days,  
          title: {
            text: "Days",
          },
          labels: {
            show: true,
          },
          axisBorder: {
            show: true,
            color: '#000',
          },
        },
        yaxis: {
          title: {
            text: "Revenue",
          },
        },
        legend: {
          position: "top",
          horizontalAlign: "right",
          floating: true,
          offsetY: -25,
          offsetX: -5,
        },
        tooltip: {
          theme: "dark",
          marker: {
            show: true,
          },
          x: {
            show: true,
          },
        },
      };
  
      this.isLoading = false;
    },
    error: (err) => {
      console.log(err);
      this.isLoading = false;
    }});
  }
  
}
