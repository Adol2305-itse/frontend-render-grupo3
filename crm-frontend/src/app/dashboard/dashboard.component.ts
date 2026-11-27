import { Component, OnInit } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../core/services/api';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

//loading: boolean = true;

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  users: any[] = [];

  //constructor(private api: ApiService) {}
  constructor(private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {}

  //ngOnInit(): void {
   // this.loadUsers();
  //}
  //ngOnInit(): void {
  //this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  //this.loadUsers();
//}
ngOnInit(): void {
  //setTimeout(() => {
   this.loadUsers();
 // }, 900);
}

loadUsers() {
  this.api.getUsers().subscribe({
    next: (resp: any) => {
      console.log('Usuarios:', resp);
      this.users = resp.usuarios;

      this.cdr.detectChanges(); // 🔥 SOLUCIÓN CLAVE
    },
    error: (err) => {
      console.error('Error al cargar usuarios', err);
    }
  });
}
 //loadUsers() {
  //const token = localStorage.getItem('token');

  //if (!token) {
  //  console.log('No hay token');
  //  return;
  //}
   // this.api.getUsers().subscribe((resp: any) => {
 // console.log(resp);
 // this.users = resp.usuarios; // 🔥 esto es clave
//});

      
   // };
  }
