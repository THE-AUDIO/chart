import { Component, inject, OnInit } from '@angular/core';
import { BarreComponent } from './GraphType/barre/barre.component';
import { DoughnutComponent } from './GraphType/doughnut/doughnut.component';
import { RadarComponent } from './GraphType/radar/radar.component';
import { PieComponent } from './GraphType/pie/pie.component';
import { DataService } from './services/data.service';
import { HeaderComponent } from './header/header.component';
import { SideBarreComponent } from './side-barre/side-barre.component';


@Component({
  selector: 'app-root',
  imports: [
      HeaderComponent,
      SideBarreComponent,
      BarreComponent,
      DoughnutComponent,
      RadarComponent,
      PieComponent
    ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit{
  private dataSerice = inject(DataService)
  ngOnInit(): void {
    this.dataSerice.getUsers().subscribe((data)=>{
      console.log(data);
      
    })
  }
  title = 'chart';
   
  }
