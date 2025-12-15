import { Component, inject } from '@angular/core';
import type { OnInit } from '@angular/core';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';
import { FLEET_STATS } from '../../constants/fleet-dashboard.constant';
import { AddVehicleFormComponent } from '../../../../shared/components/add-vehicle-form/add-vehicle-form.component';
import { CountriesActions } from '../../../../auth/store/countries/countries.action';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-fleet-manager-dashboard',
  imports: [StatCardComponent, AddVehicleFormComponent],
  templateUrl: './fleet-manager-dashboard.component.html',
})
export class FleetManagerDashboardComponent implements OnInit {
  public stats = FLEET_STATS;
  private store = inject(Store);
  ngOnInit() {
    this.store.dispatch(CountriesActions.loadCountries());
  }
}
