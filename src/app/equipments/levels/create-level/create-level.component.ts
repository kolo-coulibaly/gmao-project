import { CommonModule, } from '@angular/common';
import { Component, EventEmitter, inject, Inject, Input, OnInit, Output } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, FormsModule, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InputModule, DropdownModule, ButtonModule, UIShellModule, ListItem, ModalService, ModalModule, BaseModal, ThemeType, ThemeModule } from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { Level } from '../level.model';
import { LevelService } from '../level.service';

@Component({
  selector: 'app-create-level',
  imports: [CommonModule, ThemeModule, FormsModule, ReactiveFormsModule, RouterModule, ModalModule, UIShellModule, GridModule, InputModule, DropdownModule, ButtonModule],
  templateUrl: './create-level.component.html',
  styleUrl: './create-level.component.scss'
})
export class CreateLevelComponent extends BaseModal implements OnInit{
  
	readonly parentLevelItems:ListItem[] = [
    {content: 'Niveau 0/Equipement superieur', selected: false},
    {content: 'Niveau 1/ Sous Equipement', selected: false},
    {content: 'Niveau 2/ Sous/Equipement', selected: false},
    {content: 'Miveau 3/ Position fonctionnelle', selected: false},
  ];
  theme:ThemeType = 'white'

  parentLevel!:Level;
  createLevelForm!:FormGroup

  constructor(protected modalService: ModalService, private fb:FormBuilder, private levelSvc:LevelService) {
      super()
  }

  ngOnInit(): void {
    this.createLevelForm = this.fb.group({
      name: new FormControl('', [Validators.required]),
      number: new FormControl('', [Validators.required]),
      description: new FormControl(),
      parentLevel: new FormControl()
    })
    this.initForm(this.parentLevel)
  }

  get controls(): {[key:string]: AbstractControl<any,any> }{
    return this.createLevelForm.controls;
  }

  private initForm(parentLevel:Level | null) {
    let parentLevelControl = this.controls['parentLevel'];
    let numberControl = this.controls['number'];

    // La valeur doit etre rempli automatique
    // parentLevelControl.disable(); 
    // numberControl.disable();

    if (parentLevel) {
        parentLevelControl.patchValue('Niveau ' + parentLevel.number + '/' + parentLevel.name )
        numberControl.patchValue('Niveau ' + parentLevel.number + 1)
    }else {
       numberControl.patchValue('Niveau 0' )
    }
  }

  createLevel() {
    console.log("(Create level): Start....")
    // Validate form input value.
    console.log("(Create level): Validate input")
    if (!this.createLevelForm.valid) {
        Object.values(this.controls).forEach(c => {
          if (c.invalid) {
            c.markAsDirty()
            c.updateValueAndValidity({onlySelf: true})
          }
        })
        return;
    }

    // Call Level Service to create a new level
    console.log("(Create level): call service")
    this.levelSvc.createLevel(this.createLevelForm.value).subscribe(
      (next)=> {
        // Traitement de cas de success
        console.log("(Create level): Sucessfull....")
      }, 
      (err) => {
        // Traitement de cas d'erreur.
        console.log("(Create level): Error creating level....")
        console.error(err)
      }
    )
  }
}
