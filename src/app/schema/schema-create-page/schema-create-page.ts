import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CreateSchemaForm } from '../create-schema-form/create-schema-form';
import { GridModule, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-schema-create-page',
  imports: [CommonModule, RouterModule, CreateSchemaForm, UIShellModule, GridModule],
  templateUrl: './schema-create-page.html',
  styleUrl: './schema-create-page.scss',
})
export class SchemaCreatePage implements OnInit{

  ngOnInit(): void {
    
  }

}
