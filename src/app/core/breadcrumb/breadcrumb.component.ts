import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { BreadcrumbModule, GridModule, UIShellModule } from 'carbon-components-angular';
import { AppStateService } from '../app-state.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-breadcrumb',
  imports: [CommonModule, GridModule, BreadcrumbModule, UIShellModule],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
})
export class BreadcrumbComponent implements OnInit {
  
  appStateStore = inject(AppStateService)
  site =  this.appStateStore.siteValue();
  ngOnInit(): void {
    this.appStateStore.site$.pipe(filter(data => data != null)).subscribe(
      (data) => this.site = data
    )

  }
}
