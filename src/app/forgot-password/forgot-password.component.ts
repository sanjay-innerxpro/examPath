import { Location, NgIf } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {  IonButton, IonContent,IonInput,IonItem,IonCheckbox,IonLabel,IonRouterLink } from "@ionic/angular/standalone";


@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
   imports:[ IonButton, IonContent,IonInput,IonItem,FormsModule,RouterModule,IonRouterLink,NgIf]

})
export class ForgotPasswordComponent  implements OnInit {
_location=inject(Location);
otpSent:boolean=false;
showOTPBox:boolean=false;
otpTimer:number=0;
  constructor() { }

  ngOnInit() {}

  model = { name: '', email: '', password: '', remember: false };
showPassword = false;

back(){
this._location.back();
}
otpSend(){
  this.showOTPBox = true;
  this.otpSent = true;
 let interval = setInterval(() => {
    this.otpTimer++;
    if(this.otpTimer == 59){
      window.clearInterval(interval);
      this.otpSent = false;
    }
  }, 1000);
}
togglePassword() {
this.showPassword = !this.showPassword;
}


signUp() {
// implement sign up logic — this is a template stub
console.log('sign up', this.model);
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
