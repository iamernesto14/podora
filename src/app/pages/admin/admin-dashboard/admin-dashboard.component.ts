import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface StatsCard {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  icon: string;
  color: string;
}

interface Episode {
  title: string;
  artist: string;
  date: string;
  duration: string;
  plays: string;
  avatar: string;
}

interface PodcastPerformance {
  category: string;
  percentage: number;
  color: string;
}

interface PodcastData {
  category: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss',
})
export class AdminDashboardComponent {
  statsCards: StatsCard[] = [
    {
      title: 'Streams',
      value: '26,450',
      change: '+20.4% ↑ from last week',
      changeType: 'positive',
      icon: '🎵',
      color: '#10B981',
    },
    {
      title: 'Audience',
      value: '45,178',
      change: '+18.2% ↑ from last week',
      changeType: 'positive',
      icon: '👥',
      color: '#F59E0B',
    },
    {
      title: 'Avg. listening time',
      value: '10,124',
      change: '+1.0% ↑ from last week',
      changeType: 'positive',
      icon: '🎧',
      color: '#3B82F6',
    },
    {
      title: 'Engagement rate',
      value: '45.78',
      change: '+12.4% ↑ from last week',
      changeType: 'positive',
      icon: '📊',
      color: '#EF4444',
    },
  ];

  audienceChartData = [
    { day: 'Sun', value: 35 },
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 85 },
    { day: 'Wed', value: 45 },
    { day: 'Thu', value: 75 },
    { day: 'Fri', value: 55 },
    { day: 'Sat', value: 90 },
  ];

  activityData = [
    { month: 'Jan', value: 45 },
    { month: 'Feb', value: 85 },
    { month: 'Mar', value: 75 },
    { month: 'Apr', value: 65 },
    { month: 'May', value: 95 },
    { month: 'Jun', value: 55 },
    { month: 'Jul', value: 85 },
  ];

  podcastData: PodcastData[] = [
    { category: 'Comedy', value: 200, color: '#3B82F6' },
    { category: 'History', value: 150, color: '#F59E0B' },
    { category: 'Business', value: 180, color: '#10B981' },
    { category: 'Crime', value: 120, color: '#8B5CF6' },
    { category: 'Lifestyle', value: 90, color: '#F97316' },
    { category: 'Sports', value: 70, color: '#EF4444' },
  ];

  trendingEpisodes: Episode[] = [
    {
      title: 'Conscious Living',
      artist: 'Esther Howard',
      date: 'June 7,2023',
      duration: '31:02 min',
      plays: '413k',
      avatar: '🎯',
    },
    {
      title: 'Mindful Tech',
      artist: 'Jacob Jones',
      date: 'June 7,2023',
      duration: '25:52 min',
      plays: '520k',
      avatar: '🧠',
    },
    {
      title: 'Never Die',
      artist: 'Robert Fox',
      date: 'June 7,2023',
      duration: '22:46 min',
      plays: '352k',
      avatar: '⚡',
    },
    {
      title: 'Right Jazz',
      artist: 'Joy Falcon',
      date: 'June 7,2023',
      duration: '45:31 min',
      plays: '288k',
      avatar: '🎷',
    },
  ];

  constructor() {}

  ngOnInit(): void {
    // Initialize any data loading here
  }

  getMaxValue(data: any[]): number {
    return Math.max(...data.map((item) => item.value));
  }

  getActivityColor(index: number): string {
    const colors = [
      '#FEF3C7',
      '#3B82F6',
      '#10B981',
      '#F97316',
      '#8B5CF6',
      '#EF4444',
      '#10B981',
    ];
    return colors[index % colors.length];
  }
}
