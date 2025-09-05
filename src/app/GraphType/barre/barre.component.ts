import { AfterViewInit, Component } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-barre',
  imports: [],
  templateUrl: './barre.component.html',
  styleUrl: './barre.component.scss'
})
export class BarreComponent implements AfterViewInit{
    ngAfterViewInit(): void {
    new Chart("myChart", {
      type: 'bar',
      data: {
        labels: ['nandraina', 'theo', 'ricka','bacino','other'],
        datasets: [{
          label: 'Top 5 THE BEST USER',
          data: [45, 20, 50,40,20],
          backgroundColor: [ '#baf354','#cedefa','#4c82f6','#cedefa','#baf354'],
          borderRadius:10,
          categoryPercentage:.9,
        }]
      }
    });
  }
}
