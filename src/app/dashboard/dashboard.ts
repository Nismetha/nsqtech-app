import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  userid: string | null = '';
  role: string | null = '';

  records = [
    { id: 1, name: 'Tea Shop', amount: 50, category: 'Food' },
    { id: 2, name: 'Bus Ticket', amount: 30, category: 'Travel' },
    { id: 3, name: 'Stationery', amount: 100, category: 'Education' }
  ];

  ngOnInit() {
    this.userid = localStorage.getItem('userid');
    this.role = localStorage.getItem('role');
  }
}