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
import { DashboardService } from '../../dashboard.service';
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
  selector: 'app-yearly-sales',
  templateUrl: './yearly-sales.component.html',
  styleUrls: ['./yearly-sales.component.sass']
})
export class YearlySalesComponent implements OnInit {
  public barChartOptions: Partial<ChartOptions>;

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
    { name: "Novembar", value: 11  },
    { name: "December", value: 12 },
  ];
  isLoading: boolean;
  currentYear = new Date().getFullYear();
  currentMonth = this.monthsArray[new Date().getMonth()];
  chartParametersForm: FormGroup;

  constructor(
    private dashboardService:DashboardService,
    private dialog: MatDialog,
    private fb: FormBuilder,
  ) {

  }

  ngOnInit(): void {
    this.chartParametersForm = this.createChartParamtersForm();
    
    this.getSalesPerYear()
  }

  createChartParamtersForm() {
    return this.fb.group({
      year: [this.currentYear],
      month: [this.currentMonth.value],
    });
  }


  onSelectYear(event: any){
    this.getSalesPerYear()
  }

  onSelectMonth(event: any){
    this.getSalesPerYear()
  }

  getSalesPerYear(){
    this.isLoading = true;

    let month: any[] = [];
    let amounts: any[] = [];
    let monthName: any[] = [];
    let params;

 const year = this.chartParametersForm.value.year;
   
    this.dashboardService.getMonthlySales(year).subscribe({
      next: (res:any)  => {

      if(res.entity.length > 0){

      res.entity.forEach(item => {
        month.push(item.month);
        monthName.push(item.monthName);
        amounts.push(item.amt);
      })

      }else {
        month = [];
        monthName = [];
        amounts = [];
      }

      this.barChartOptions = {
        series: [
          {
            name: "Sales",
            data: amounts,
          },
          
        ],
        chart: {
          type: "bar",
          height: 350,
          foreColor: "#9aa0ac",
          stacked: false,
          toolbar: {
            show: false,
          },
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              legend: {
                position: "bottom",
                offsetX: -10,
                offsetY: 0,
              },
            },
          },
        ],
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: "30%",
          },
        },
        // dataLabels: {
        //   enabled: false,
        // },
        xaxis: {
          type: "category",
          categories: monthName,
        },
        legend: {
          show: false,
        },
        fill: {
          opacity: 1,
          colors: ["#177147", "#397157", "#2D7152", "#22714D"],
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
      console.log(err)
      this.isLoading = false
    }})
  }
}
