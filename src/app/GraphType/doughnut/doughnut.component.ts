import { AfterViewInit, Component } from '@angular/core';
import { Chart } from 'chart.js/auto';


@Component({
  selector: 'app-doughnut',
  imports: [],
  templateUrl: './doughnut.component.html',
  styleUrl: './doughnut.component.scss'
})
export class DoughnutComponent implements AfterViewInit{
  data = {
  labels: [
    'Red',
    'Blue',
    'Yellow'
  ],
  datasets: [{
    label:'COULEUR DU MOI',
    data: [300, 50, 100],
    backgroundColor: [
      '#baf354',
      '#cad9fa',
      '#195ff2'
    ],
    hoverOffset: 10,
    borderRadius:10,
    spacing	:15
  }],
};
  ngAfterViewInit(): void {
    new Chart("doughnut_chart",{
      type:'doughnut',
      data:this.data,
      options:{
        circumference:180,
        rotation:270,
      }
    })
  }
}
