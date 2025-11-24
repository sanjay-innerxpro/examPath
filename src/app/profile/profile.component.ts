import { Location, NgFor } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {IonContent, IonIcon } from '@ionic/angular/standalone'

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  imports:[IonContent,NgFor]
})
export class ProfileComponent  implements OnInit {
  _location=inject(Location);
menu = [
{ icon: 'pi-user', label: 'PROFILE', color: '#FFD479' },
{ icon: 'pi-book', label: 'Course select', color: '#FF4FFB' },
{ icon: 'pi-graduation-cap', label: 'Complete exams', color: '#9C7BFF' },
{ icon: 'pi-share-alt', label: 'Refer app', color: '#00C1A6' },
{ icon: 'pi-question-circle', label: 'Help', color: '#75D66F' },
{ icon: 'pi-sign-out', label: 'Sign out', color: '#22222220' }
];
  constructor() { }

  ngOnInit() {}
  back(){
    this._location.back();
  }
}
