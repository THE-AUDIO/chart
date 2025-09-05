import { Component } from '@angular/core';
import { Chart } from 'chart.js';


@Component({
  selector: 'app-pie',
  imports: [],
  templateUrl: './pie.component.html',
  styleUrl: './pie.component.scss'
})
export class PieComponent {
    data = {
    labels: [
      'Red',
      'Blue',
      'Yellow'
    ],
    datasets: [{
      label: 'COLOR OF THE YEAR',
      data: [300, 50, 100],
      backgroundColor: [
        'rgb(255, 99, 132)',
        'rgb(54, 162, 235)',
        'rgb(255, 205, 86)'
      ],
      hoverOffset: 10
    }]
  };
  config = {
    type: 'doughnut',
    data: this.data,
  };
    ngAfterViewInit(): void {
      new Chart("pie_chart",{
        type:'pie',
        data:this.data,
      })
    }
}
