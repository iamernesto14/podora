import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TeamMember, TeamMemberRequest, TeamMembersResponse } from '../../../models/team-member.model';
import { environment } from '../../../../environments/enviroment';

@Injectable({
  providedIn: 'root',
})
export class TeamMembersService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/team-members`;

  /**
   * Delete a team member by ID
   * Also removes their associated social media links
   * @param id number - team member ID
   * @returns Observable<{ status: string; message: string }>
   */

  /**
   * Fetch team members with pagination
   * If the API doesn’t support `?page` param, always return base URL for page=1.
   * @param page number - defaults to 1
   * @returns Observable<TeamMembersResponse>
   */
  getTeamMembers(page: number = 1): Observable<TeamMembersResponse> {
    // If page = 1 → call without query param
    if (page === 1) {
      return this.http.get<TeamMembersResponse>(this.baseUrl);
    }

    // Otherwise → call with ?page=n
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<TeamMembersResponse>(this.baseUrl, { params });
  }

  createTeamMember(
    userData: TeamMemberRequest
  ): Observable<TeamMembersResponse> {
    return this.http.post<TeamMembersResponse>(`${this.baseUrl}`, userData);
  }

  deleteTeamMember(
    id: number
  ): Observable<{ status: string; message: string }> {
    const url = `${this.baseUrl}/${id}`;
    return this.http.delete<{ status: string; message: string }>(url);
  }

  updateTeamMember(
    id: number,
    memberData: TeamMemberRequest
  ): Observable<TeamMember> {
    const url = `${this.baseUrl}/${id}`;
    return this.http.put<TeamMember>(url, memberData);
  }
}
