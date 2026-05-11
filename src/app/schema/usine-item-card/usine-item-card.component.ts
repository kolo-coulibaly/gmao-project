import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule, IconModule, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-usine-item-card',
  imports: [CommonModule, RouterModule, ButtonModule, UIShellModule, IconModule],
  templateUrl: './usine-item-card.component.html',
  styleUrl: './usine-item-card.component.scss',
})
export class UsineItemCardComponent implements OnInit{

  @Input() item:any
  ngOnInit(): void {
    
  }

}
