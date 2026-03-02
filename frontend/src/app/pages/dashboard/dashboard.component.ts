import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api/api.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit, AfterViewInit {
  stats: any = {
    totalStudents: 0,
    totalTeachers: 0,
    totalCourses: 0,
    averageGrade: 0,
    enrollmentRate: 0
  };

  @ViewChild('enrollmentChart') enrollmentChart!: ElementRef;

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.api.getStats().subscribe({
      next: (data) => this.stats = data,
      error: (err) => console.error('Failed to load stats', err)
    });
  }

  ngAfterViewInit() {
    this.initChart();
  }

  initChart() {
    new Chart(this.enrollmentChart.nativeElement, {
      type: 'line',
      data: {
        labels: ['S1 - 2024', 'S2 - 2024', 'S1 - 2025', 'S2 - 2025'],
        datasets: [{
          label: 'Inscriptions',
          data: [120, 150, 180, 220],
          borderColor: '#9333ea',
          backgroundColor: 'rgba(147, 51, 234, 0.2)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#4f46e5',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#4f46e5'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(255, 255, 255, 0.1)'
            },
            ticks: {
              color: '#94a3b8'
            }
          },
          y: {
            grid: {
              color: 'rgba(255, 255, 255, 0.1)'
            },
            ticks: {
              color: '#94a3b8'
            }
          }
        }
      }
    });
  }
}
