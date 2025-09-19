import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface TeamMember {
  name: string;
  role: string;
  phone: string;
  email: string;
  status: 'Available' | 'Unavailable' | 'Off Duty';
  treatment: string;
  shift: string;
}

@Component({
  selector: 'app-admin-confession',
  imports: [CommonModule],
  templateUrl: './admin-confession.component.html',
  styleUrl: './admin-confession.component.scss',
})
export class AdminConfessionComponent {
  activeTab: 'all' | 'active' | 'inactive' = 'all';

  teamMembers: TeamMember[] = [
    {
      name: 'Dr. John Doe',
      role: 'Lead Cardiologist',
      phone: '(303) 555-0105',
      email: 'tonya.hill@example.com',
      status: 'Available',
      treatment: 'Cardiovascular Surgery',
      shift: '8:00 AM - 4:00 PM',
    },
    {
      name: 'Nurse Mike Clark',
      role: 'Nurse',
      phone: '(201) 555-0124',
      email: 'sara.cruz@example.com',
      status: 'Unavailable',
      treatment: 'Surgical Procedure',
      shift: 'Off',
    },
    {
      name: 'Floyd Miles',
      role: 'Dermatology',
      phone: '(677) 555-0104',
      email: 'felicia.reid@example.com',
      status: 'Off Duty',
      treatment: 'Chemotherapy',
      shift: 'Off',
    },
  ];
}
