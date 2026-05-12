import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { GridModule, TabsModule, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-usine-details-page',
  imports: [CommonModule, RouterModule, TabsModule, UIShellModule, GridModule],
  templateUrl: './usine-details-page.component.html',
  styleUrl: './usine-details-page.component.scss',
})
export class UsineDetailsPageComponent implements OnInit{

  ngOnInit(): void {
    
  }

}
