import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule, DropdownModule, GridModule, IconModule, InputModule, ListItem, ProgressIndicatorModule, Step, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-create-schema-form',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, GridModule, ButtonModule, ProgressIndicatorModule, InputModule, DropdownModule, UIShellModule, IconModule],
  templateUrl: './create-schema-form.html',
  styleUrl: './create-schema-form.scss',
})
export class CreateSchemaForm  {
  currentStep = 0;

  steps:Step[] = [
    {
      label: 'Informations',
    },
    {
      label: 'Configuration',
    },
    {
      label: 'Confirmation',
    }
  ];

  step1Form!: FormGroup;
  step2Form!: FormGroup;

  types = [
    {
      content: 'Equipement'
    },
    {
      content: 'Sous-équipement'
    },
    {
      content: 'Capteur'
    }
  ];

  statuses = [
    {
      content: 'Actif'
    },
    {
      content: 'Inactif'
    },
    {
      content: 'Maintenance'
    }
  ];

  constructor(private fb: FormBuilder) {
    this.initializeForms();
  }

  /**
   * Initialisation des formulaires
   */
  private initializeForms(): void {

    this.step1Form = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      description: ['']
    });

    this.step2Form = this.fb.group({
      type: [null, Validators.required],
      status: [null, Validators.required]
    });

  }

  /**
   * Changer d'étape
   */
  changeStep(step: number): void {

    if (step > this.currentStep) {

      const isCurrentStepValid = this.validateCurrentStep();

      if (!isCurrentStepValid) {
        return;
      }

    }

    this.currentStep = step;

    this.updateStepsState();
  }
    /**
   * Validation de l'étape courante
   */
  validateCurrentStep(): boolean {

    switch (this.currentStep) {

      case 0:

        this.step1Form.markAllAsTouched();

        return this.step1Form.valid;

      case 1:

        this.step2Form.markAllAsTouched();

        return this.step2Form.valid;

      default:
        return true;

    }

  }

  /**
   * Mise à jour du progress indicator
   */
  private updateStepsState(): void {

    this.steps = this.steps.map((step, index) => {

      if (index < this.currentStep) {
        return {
          ...step,
          state: 'complete'
        };
      }

      if (index === this.currentStep) {
        return {
          ...step,
          state: 'current'
        };
      }

      return {
        ...step,
        state: 'incomplete'
      };

    });

  }

  /**
   * Soumission finale
   */
  submit(): void {

    const payload = {
      ...this.step1Form.value,
      ...this.step2Form.value
    };

    console.log('Payload:', payload);

    // Exemple appel API
    // await firstValueFrom(
    //   this.service.create(payload)
    // );

  }


  }


