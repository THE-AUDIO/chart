import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-side-barre',
  imports: [CommonModule],
  templateUrl: './side-barre.component.html',
  styleUrl: './side-barre.component.scss'
})
export class SideBarreComponent {
  selectedOption:string='Overview';
   hoverOption(opt:string):void{
    this.selectedOption = opt
   }
}
