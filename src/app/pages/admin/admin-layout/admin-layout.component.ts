import { Component } from '@angular/core';
import { AdminSideBarComponent } from "../../../shared/components/admin-side-bar/admin-side-bar.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-admin-layout',
  imports: [AdminSideBarComponent, RouterOutlet],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss'
})
export class AdminLayoutComponent {

}
