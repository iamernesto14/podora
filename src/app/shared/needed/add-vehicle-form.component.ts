import { Component, inject, signal } from '@angular/core';
import type { FormControl } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputFieldComponent } from '../input-field/input-field.component';
import { SelectFieldComponent } from '../select-field/select-field.component';
import { PrimaryButtonComponent } from '../primary-button/primary-button.component';
import { FeatureInputComponent } from '../feature-input/feature-input.component';
import { UploadBoxComponent } from '../upload-box/upload-box.component';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { map } from 'rxjs';
import { selectCountries } from '../../../auth/store/countries/countries.selectors';

@Component({
  selector: 'app-add-vehicle-form',
  imports: [
    ReactiveFormsModule,
    InputFieldComponent,
    SelectFieldComponent,
    PrimaryButtonComponent,
    FeatureInputComponent,
    UploadBoxComponent,
    AsyncPipe,
  ],
  templateUrl: './add-vehicle-form.component.html',
})
export class AddVehicleFormComponent {
  private formBuilder = inject(FormBuilder);
  private store = inject(Store);
  public countries$ = this.store.select(selectCountries).pipe(
    map((countries) =>
      [...countries]
        .sort((a, b) => a.name.common.localeCompare(b.name.common))
        .map((country) => ({
          label: country.name.common,
          value: country.name.common,
        }))
    )
  );

  public addVehicleForm = this.formBuilder.group({
    brand: ['', [Validators.required]],
    model: ['', [Validators.required]],
    year: [null],
    category: [''],
    licensePlate: ['', [Validators.required]],
    mileage: [null],
    dailyRate: [null],
    color: ['', [Validators.required]],
    transmission: ['', [Validators.required]],
    fuelType: ['', [Validators.required]],
    location: [''],
    status: ['', [Validators.required]],
    vehicleType: [''],
    vehicleImages: [[]],
    features: [[]],
  });

  public transmissionOptions = signal([
    { label: 'Automatic', value: 'automatic' },
    { label: 'Manual', value: 'manual' },
  ]);

  public fuelTypeOptions = signal([
    { label: 'Petrol', value: 'petrol' },
    { label: 'Diesel', value: 'diesel' },
    { label: 'Electric', value: 'electric' },
  ]);

  public getControl(controlName: string): FormControl {
    return this.addVehicleForm.get(controlName) as FormControl;
  }

  public onSubmit() {
    // TODO: Implement API call to add vehicle
  }
}
