import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonCheckbox,
  IonLabel,
  IonRouterLink,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [
    IonButton,
    IonContent,
    IonInput,
    IonItem,
    IonCheckbox,
    IonLabel,
    FormsModule,
    RouterModule,
    IonRouterLink,
  ],
})
export class LoginComponent implements OnInit {
  router=inject(Router);
  constructor() {}

  ngOnInit() {}
  _location = inject(Location);

  model = { name: '', email: '', password: '', remember: false };
  showPassword = false;

  back() {
    this._location.back();
  }
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  signUp() {
    // implement sign up logic — this is a template stub
    console.log('sign up', this.model);
    this.router.navigate(['tab/tabs/tab1']);
  }

  goLogin() {
    // navigate to login page (use router in real app)
    console.log('go to login');
  }

  onBack() {
    // handle back navigation
    console.log('back');
  }
}
