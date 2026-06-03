import { CommonModule, } from '@angular/common';
import { Component, EventEmitter, inject, Inject, Input, OnInit, Output } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, FormsModule, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InputModule, DropdownModule, ButtonModule, UIShellModule, ListItem, ModalService, ModalModule, BaseModal, ThemeType, ThemeModule, SelectModule } from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { Level } from '../level.model';
import { LevelService } from '../level.service';
import { AppStateService } from '../../../core/app-state.service';
import { filter } from 'rxjs';
import { EquipmentService } from '../../equipment.service';

@Component({
  selector: 'app-create-level',
  imports: [CommonModule, SelectModule, ThemeModule, FormsModule, ReactiveFormsModule, RouterModule, ModalModule, UIShellModule, GridModule, InputModule, DropdownModule, ButtonModule],
  templateUrl: './create-level.component.html',
  styleUrl: './create-level.component.scss'
})
export class CreateLevelComponent extends BaseModal implements OnInit{
  appStateStore = inject(AppStateService);
  theme:ThemeType = 'white'
  createLevelForm!:FormGroup
  nextLevel = 0;

  constructor(
    public equimentSvc:EquipmentService,
    protected modalService: ModalService,
    private fb:FormBuilder) {
      super()
  }

  ngOnInit(): void {
  
    this.createLevelForm = this.fb.group({
      siteId: new FormControl('', [Validators.required]),
      name: new FormControl('', [Validators.required]),
      code: new FormControl('', [Validators.required]),
      description: new FormControl()
    })

    this.appStateStore.site$.pipe(filter(data => data != null)).subscribe(
      (site) => {
        this.createLevelForm.patchValue({siteId: site.id}),
        this.loadNextLevel(site.id);
      }
    )
  }

  loadNextLevel(siteId:string) {
    this.equimentSvc.getNextLevelOfSite(siteId).subscribe(
      data => this.nextLevel = data.nextLevel
    )
  }

  get controls(): {[key:string]: AbstractControl<any,any> }{
    return this.createLevelForm.controls;
  }


  createLevel() {
    if (!this.createLevelForm.valid) {
        Object.values(this.controls).forEach(c => {
          if (c.invalid) {
            c.markAsDirty()
            c.updateValueAndValidity({onlySelf: true})
          }
        })
    }

    this.equimentSvc.addLevel(this.createLevelForm.value).subscribe(
      (success) => this.closeModal(),
      (err ) => console.error(err) 
    )
  }
}
