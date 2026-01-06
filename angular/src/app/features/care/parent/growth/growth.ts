import {
  Component,
  OnInit,
  AfterViewInit,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-growth',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],

  template: `
  <div class="parent-layout">

    <!-- HEADER WITH CHILD INFO -->
    <div class="parent-header">
      <div class="child-banner">
        <div class="avatar">👶</div>
        <div class="child-info">
          <h1>Growth Tracker</h1>
          <p class="child-name">Child: {{childName}}</p>
          <div class="stats">
            <span class="stat-badge">Age: {{childAge}}</span>
            <span class="stat-badge">Last Check: {{lastRecordDate}}</span>
            <span class="stat-badge status-good">Healthy</span>
          </div>
        </div>
      </div>
    </div>

    <!-- QUICK STATS -->
    <div class="quick-stats">
      <div class="stat-card blue">
        <div class="stat-icon">📏</div>
        <div class="stat-details">
          <h3>Current Height</h3>
          <p class="stat-value">{{latestHeight || '--'}} cm</p>
          <p class="stat-trend">↗ Above average</p>
        </div>
      </div>

      <div class="stat-card green">
        <div class="stat-icon">⚖️</div>
        <div class="stat-details">
          <h3>Current Weight</h3>
          <p class="stat-value">{{latestWeight || '--'}} kg</p>
          <p class="stat-trend">→ Normal range</p>
        </div>
      </div>

      <div class="stat-card purple">
        <div class="stat-icon">📊</div>
        <div class="stat-details">
          <h3>BMI</h3>
          <p class="stat-value">{{latestBMI || '--'}}</p>
          <p class="stat-trend">Healthy</p>
        </div>
      </div>

      <div class="stat-card orange">
        <div class="stat-icon">😴</div>
        <div class="stat-details">
          <h3>Sleep Avg</h3>
          <p class="stat-value">{{avgSleep || '--'}} hrs</p>
          <p class="stat-trend">Good</p>
        </div>
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <div class="parent-main-grid">

      <!-- LEFT: ADD RECORD -->
      <div class="add-record-card">
        <div class="card-header">
          <h2>➕ Add New Record</h2>
          <p class="sub">Keep track of your child's growth</p>
        </div>

        <form (ngSubmit)="saveGrowth()" class="simple-form">
          
          <div class="form-row">
            <div class="input-group">
              <label>📏 Height (cm)</label>
              <input type="number" placeholder="e.g. 85" 
                [(ngModel)]="growthForm.height" name="height"
                (input)="recalcBMI()">
            </div>
            
            <div class="input-group">
              <label>⚖️ Weight (kg)</label>
              <input type="number" placeholder="e.g. 12" 
                [(ngModel)]="growthForm.weight" name="weight"
                (input)="recalcBMI()">
            </div>
          </div>

          <div class="form-row">
            <div class="input-group">
              <label>📊 BMI</label>
              <input type="text" [(ngModel)]="growthForm.bmi" 
                name="bmi" readonly class="bmi-input">
            </div>
          </div>

          <div class="form-row">
            <div class="input-group">
              <label>😴 Sleep (hours)</label>
              <input type="number" placeholder="e.g. 10" 
                [(ngModel)]="growthForm.sleepHours" name="sleepHours">
            </div>
            
            <div class="input-group">
              <label>🍽️ Diet Type</label>
              <select [(ngModel)]="growthForm.dietType" name="dietType">
                <option value="">Select</option>
                <option>Vegetarian</option>
                <option>Non-Vegetarian</option>
                <option>Mixed</option>
                <option>Breastfeeding</option>
                <option>Formula</option>
              </select>
            </div>
          </div>

          <div class="input-group">
            <label>📝 Notes</label>
            <textarea placeholder="Any observations..." 
              [(ngModel)]="growthForm.notes" name="notes" rows="3"></textarea>
          </div>

          <button type="submit" class="submit-btn">
            {{editMode ? 'Update Record' : 'Save Record'}}
          </button>
          
          <button *ngIf="editMode" type="button" 
            class="cancel-btn" (click)="cancelEdit()">
            Cancel
          </button>
        </form>
      </div>

      <!-- MIDDLE: GROWTH CHART -->
      <div class="chart-card">
        <div class="card-header">
          <h2>📈 Growth Chart</h2>
          <p class="sub">Height progression over time</p>
        </div>
        <div class="chart-container">
          <canvas id="growthChart"></canvas>
        </div>
        <div class="chart-legend">
          <div class="legend-item">
            <span class="legend-dot blue-dot"></span>
            <span>Your Child</span>
          </div>
          <div class="legend-item">
            <span class="legend-dot gray-dot"></span>
            <span>WHO Average</span>
          </div>
        </div>
      </div>

      <!-- RIGHT: HISTORY -->
      <div class="history-card">
        <div class="card-header">
          <h2>📋 Growth History</h2>
          <div class="header-actions">
            <button class="export-btn">📥 Export</button>
          </div>
        </div>

        <div *ngIf="growthList.length === 0" class="empty-state">
          <div class="empty-icon">📊</div>
          <h3>No records yet</h3>
          <p>Add your first growth record to track progress</p>
        </div>

        <div class="history-list">
          <div *ngFor="let g of growthList" class="history-item">
            <div class="item-header">
              <span class="date-badge">{{g.createdAt | date: 'MMM d, y'}}</span>
              <span class="time-badge">{{g.createdAt | date: 'h:mm a'}}</span>
              <button class="edit-btn" (click)="editGrowth(g)">✏️ Edit</button>
            </div>
            
            <div class="item-metrics">
              <div class="metric">
                <span class="metric-label">Height</span>
                <span class="metric-value">{{g.height}} cm</span>
              </div>
              <div class="metric">
                <span class="metric-label">Weight</span>
                <span class="metric-value">{{g.weight}} kg</span>
              </div>
              <div class="metric">
                <span class="metric-label">BMI</span>
                <span class="metric-value">{{g.bmi}}</span>
              </div>
            </div>

            <div class="item-details">
              <span class="detail-pill">
                😴 {{g.sleepHours}}h sleep
              </span>
              <span class="detail-pill">
                🍽️ {{g.dietType}}
              </span>
            </div>

            <div *ngIf="g.notes" class="item-notes">
              <strong>Notes:</strong> {{g.notes}}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- DOCTOR NOTES SECTION -->
    <div *ngIf="doctorNotes.length > 0" class="doctor-notes-section">
      <h2>👨‍⚕️ Doctor's Notes</h2>
      <div class="notes-list">
        <div *ngFor="let note of doctorNotes" class="doctor-note">
          <div class="note-header">
            <span class="doctor-name">Dr. {{note.doctorName}}</span>
            <span class="note-date">{{note.date | date}}</span>
          </div>
          <p class="note-content">{{note.content}}</p>
        </div>
      </div>
    </div>

  </div>
  `,

  styles: [`
    /* PARENT THEME */
    .parent-layout {
      padding: 20px;
      min-height: 100vh;
      background: #f8fafc;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    /* HEADER */
    .parent-header {
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      border-radius: 20px;
      padding: 25px 30px;
      color: white;
      margin-bottom: 25px;
      box-shadow: 0 10px 30px rgba(79, 70, 229, 0.2);
    }

    .child-banner {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .avatar {
      font-size: 50px;
      background: rgba(255,255,255,0.2);
      border-radius: 50%;
      width: 80px;
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .child-info h1 {
      margin: 0;
      font-size: 32px;
      font-weight: 700;
    }

    .child-name {
      margin: 5px 0 10px 0;
      opacity: 0.9;
    }

    .stats {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }

    .stat-badge {
      background: rgba(255,255,255,0.15);
      padding: 6px 15px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 500;
    }

    .status-good {
      background: rgba(34, 197, 94, 0.2);
      color: #22c55e;
    }

    /* QUICK STATS */
    .quick-stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      margin-bottom: 30px;
    }

    .stat-card {
      background: white;
      border-radius: 16px;
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.05);
      transition: transform 0.3s;
    }

    .stat-card:hover {
      transform: translateY(-5px);
    }

    .blue { border-left: 5px solid #3b82f6; }
    .green { border-left: 5px solid #10b981; }
    .purple { border-left: 5px solid #8b5cf6; }
    .orange { border-left: 5px solid #f59e0b; }

    .stat-icon {
      font-size: 30px;
    }

    .stat-details h3 {
      margin: 0 0 5px 0;
      font-size: 14px;
      color: #64748b;
      font-weight: 600;
    }

    .stat-value {
      margin: 0;
      font-size: 24px;
      font-weight: 700;
      color: #1e293b;
    }

    .stat-trend {
      margin: 5px 0 0 0;
      font-size: 13px;
      color: #6b7280;
    }

    /* MAIN GRID */
    .parent-main-grid {
      display: grid;
      grid-template-columns: 1fr 1.5fr 1fr;
      gap: 25px;
      margin-bottom: 30px;
    }

    /* CARDS */
    .add-record-card,
    .chart-card,
    .history-card {
      background: white;
      border-radius: 20px;
      padding: 25px;
      box-shadow: 0 8px 25px rgba(0,0,0,0.06);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .card-header h2 {
      margin: 0;
      font-size: 20px;
      color: #1e293b;
    }

    .sub {
      margin: 5px 0 0 0;
      color: #64748b;
      font-size: 14px;
    }

    /* FORM */
    .simple-form {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    .input-group label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #374151;
      font-size: 14px;
    }

    input, select, textarea {
      width: 100%;
      padding: 12px 15px;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      font-size: 15px;
      transition: all 0.3s;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #4f46e5;
      box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
    }

    .bmi-input {
      background: #f9fafb;
      font-weight: bold;
      color: #1f2937;
    }

    /* BUTTONS */
    .submit-btn {
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      color: white;
      border: none;
      padding: 15px;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      margin-top: 10px;
    }

    .submit-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(79, 70, 229, 0.2);
    }

    .cancel-btn {
      background: #f3f4f6;
      color: #374151;
      border: 2px solid #e5e7eb;
      padding: 15px;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 10px;
      width: 100%;
    }

    .export-btn {
      background: #f8fafc;
      border: 2px solid #e2e8f0;
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 14px;
      cursor: pointer;
    }

    /* CHART */
    .chart-container {
      height: 300px;
      margin: 15px 0;
    }

    .chart-legend {
      display: flex;
      gap: 20px;
      justify-content: center;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: #6b7280;
    }

    .legend-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    .blue-dot { background: #4f46e5; }
    .gray-dot { background: #d1d5db; }

    /* HISTORY */
    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: #9ca3af;
    }

    .empty-icon {
      font-size: 50px;
      margin-bottom: 15px;
    }

    .history-item {
      border: 2px solid #f1f5f9;
      border-radius: 16px;
      padding: 18px;
      margin-bottom: 15px;
      transition: all 0.3s;
    }

    .history-item:hover {
      border-color: #c7d2fe;
      background: #f8fafc;
    }

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
    }

    .date-badge {
      background: #e0e7ff;
      color: #3730a3;
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 600;
    }

    .time-badge {
      background: #f3f4f6;
      color: #6b7280;
      padding: 5px 10px;
      border-radius: 20px;
      font-size: 13px;
    }

    .edit-btn {
      background: none;
      border: 1px solid #d1d5db;
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 13px;
      cursor: pointer;
    }

    .item-metrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin-bottom: 15px;
    }

    .metric {
      background: #f8fafc;
      padding: 12px;
      border-radius: 12px;
      text-align: center;
    }

    .metric-label {
      display: block;
      font-size: 12px;
      color: #6b7280;
      margin-bottom: 5px;
    }

    .metric-value {
      display: block;
      font-size: 18px;
      font-weight: 700;
      color: #1f2937;
    }

    .item-details {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 10px;
    }

    .detail-pill {
      background: #e0f2fe;
      color: #0369a1;
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 13px;
    }

    .item-notes {
      background: #fefce8;
      border-left: 4px solid #f59e0b;
      padding: 12px;
      border-radius: 8px;
      font-size: 14px;
      color: #92400e;
    }

    /* DOCTOR NOTES */
    .doctor-notes-section {
      background: white;
      border-radius: 20px;
      padding: 25px;
      margin-top: 25px;
      box-shadow: 0 8px 25px rgba(0,0,0,0.06);
    }

    .doctor-notes-section h2 {
      margin: 0 0 20px 0;
      color: #1e293b;
    }

    .doctor-note {
      border: 1px solid #e5e7eb;
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 15px;
      background: #f9fafb;
    }

    .note-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .doctor-name {
      font-weight: 700;
      color: #1f2937;
    }

    .note-date {
      color: #6b7280;
      font-size: 14px;
    }

    .note-content {
      margin: 0;
      color: #374151;
      line-height: 1.6;
    }

    /* RESPONSIVE */
    @media (max-width: 1200px) {
      .parent-main-grid {
        grid-template-columns: 1fr 1fr;
      }
      
      .quick-stats {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .parent-main-grid {
        grid-template-columns: 1fr;
      }
      
      .quick-stats {
        grid-template-columns: 1fr;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class GrowthComponent implements OnInit, AfterViewInit {
  
  childId = '';
  childName = 'Rahul Kumar'; // Replace with actual child data
  childAge = '2 years 3 months';
  editMode = false;
  selectedRecordId = '';
  growthList: any[] = [];
  chart: any;
  dataLoaded = false;
  
  // For display purposes
  latestHeight = '';
  latestWeight = '';
  latestBMI = '';
  avgSleep = '';
  lastRecordDate = '--';
  
  doctorNotes = [
    { doctorName: 'Smith', date: new Date(), content: 'Child is growing well within normal ranges. Continue current diet.' },
    { doctorName: 'Patel', date: new Date('2024-01-15'), content: 'Recommended increasing protein intake for muscle development.' }
  ];

  apiUrl = 'http://localhost:3007/api/growth';

  growthForm: any = {
    child: '',
    height: '',
    weight: '',
    bmi: '',
    sleepHours: '',
    dietType: '',
    notes: ''
  };

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.childId = this.route.snapshot.paramMap.get('id') || '';
    this.growthForm.child = this.childId;
    this.loadGrowth();
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const interval = setInterval(() => {
      if (this.dataLoaded) {
        this.renderChart();
        this.updateDisplayStats();
        clearInterval(interval);
      }
    }, 200);
  }

  loadGrowth() {
    this.http.get(`${this.apiUrl}/by-child/${this.childId}`)
      .subscribe((res: any) => {
        this.growthList = res.growth || [];
        this.dataLoaded = true;
        this.updateDisplayStats();
      });
  }

  updateDisplayStats() {
    if (this.growthList.length > 0) {
      const latest = this.growthList[this.growthList.length - 1];
      this.latestHeight = latest.height;
      this.latestWeight = latest.weight;
      this.latestBMI = latest.bmi;
      this.lastRecordDate = new Date(latest.createdAt).toLocaleDateString();
      
      // Calculate average sleep
      const totalSleep = this.growthList.reduce((sum, g) => sum + Number(g.sleepHours), 0);
      this.avgSleep = (totalSleep / this.growthList.length).toFixed(1);
    }
  }

  recalcBMI() {
    const h = Number(this.growthForm.height);
    const w = Number(this.growthForm.weight);
    if (!h || !w) { this.growthForm.bmi = ''; return; }

    this.growthForm.bmi = (w / ((h / 100) ** 2)).toFixed(1);
  }

  saveGrowth() {
    if (
      !this.growthForm.height ||
      !this.growthForm.weight ||
      !this.growthForm.sleepHours ||
      !this.growthForm.dietType
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (!this.editMode) {
      this.http.post(this.apiUrl, this.growthForm).subscribe(() => {
        alert("Growth record added successfully!");
        this.resetForm();
        this.loadGrowth();
      });
      return;
    }

    this.http.put(`${this.apiUrl}/${this.selectedRecordId}`, this.growthForm)
      .subscribe(() => {
        alert("Record updated!");
        this.resetForm();
        this.editMode = false;
        this.loadGrowth();
      });
  }

  editGrowth(g: any) {
    this.editMode = true;
    this.selectedRecordId = g._id;

    this.growthForm = {
      child: this.childId,
      height: g.height,
      weight: g.weight,
      bmi: g.bmi,
      sleepHours: g.sleepHours,
      dietType: g.dietType,
      notes: g.notes
    };
  }

  cancelEdit() {
    this.resetForm();
    this.editMode = false;
  }

  resetForm() {
    this.growthForm = {
      child: this.childId,
      height: '',
      weight: '',
      bmi: '',
      sleepHours: '',
      dietType: '',
      notes: ''
    };
  }

  async renderChart() {
    if (!isPlatformBrowser(this.platformId)) return;

    const canvas = document.getElementById("growthChart") as HTMLCanvasElement | null;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ChartModule = await import("chart.js/auto");
    const Chart = ChartModule.default;

    const labels = this.growthList.map(g =>
      new Date(g.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    );

    const heights = this.growthList.map(g => g.height);

    if (this.chart) this.chart.destroy();

    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, "#4f46e5");
    gradient.addColorStop(1, "#7c3aed");

    this.chart = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Height (cm)",
            data: heights,
            borderColor: gradient,
            borderWidth: 3,
            tension: 0.4,
            pointRadius: 6,
            pointBackgroundColor: "#4f46e5",
            pointBorderColor: "#ffffff",
            pointBorderWidth: 2,
            fill: true,
            backgroundColor: 'rgba(79, 70, 229, 0.05)'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { 
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1f2937',
            titleColor: '#f9fafb',
            bodyColor: '#f9fafb',
            padding: 12,
            cornerRadius: 8
          }
        },
        scales: {
          x: { 
            grid: { display: false },
            ticks: { color: '#6b7280' }
          },
          y: { 
            grid: { color: "#f1f5f9" },
            ticks: { color: '#6b7280' }
          }
        }
      }
    });
  }
}