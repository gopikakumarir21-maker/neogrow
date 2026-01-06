import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-parent-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>All Parents</h2>

      <table class="tbl">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>User ID</th>
            <th>Contact</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let p of parents">
            <td>{{ p.name }}</td>
            <td>{{ p.email }}</td>
            <td>{{ p.parentUserId }}</td>
            <td>{{ p.contact }}</td>
            <td>{{ p.address }}</td>
            <td>
              <button class="btn-delete" (click)="deleteParent(p._id)">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,

  styles: [`
    .container { padding: 20px; }
    table.tbl { width: 100%; border-collapse: collapse; background: white; }
    th, td { padding: 12px; border-bottom: 1px solid #ddd; }
    th { background: #005eff; color: white; }

    .btn-delete {
      padding: 6px 12px;
      background: #ff4d4d;
      border: none;
      border-radius: 6px;
      color: white;
      cursor: pointer;
    }
    .btn-delete:hover {
      background: #cc0000;
    }
  `]
})
export class ParentListComponent implements OnInit {

  parents: any[] = [];
  apiUrl = "http://localhost:3007/api/patient";

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadParents();
  }

  loadParents() {
    this.http.get(this.apiUrl)
      .subscribe((res: any) => {
        this.parents = res.parents;
      });
  }

  deleteParent(id: string) {
    if (!confirm("Are you sure you want to delete this parent?")) return;

    this.http.delete(`${this.apiUrl}/${id}`)
      .subscribe(() => {
        alert("Parent deleted!");
        this.loadParents(); // reload after delete
      });
  }
}
