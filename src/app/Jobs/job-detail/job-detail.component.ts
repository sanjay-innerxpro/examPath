import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent,IonIcon } from "@ionic/angular/standalone";
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';

@Component({
  selector: 'app-job-detail',
  templateUrl: './job-detail.component.html',
  styleUrls: ['./job-detail.component.scss'],
  imports:[IonContent,IonIcon]
})
export class JobDetailComponent  implements OnInit {
  activeRoute=inject(ActivatedRoute);
  router=inject(Router);
  _location=inject(Location);
  iab=inject(InAppBrowser);
  jobDetails:any;
  constructor() { 
    this.activeRoute.queryParams.subscribe((res:any)=>{
     this.jobDetails = this.router.getCurrentNavigation()?.extras?.state?.['jobDetails'];
    })
  }

  ngOnInit() {
    console.log('job detail ',this.jobDetails);
  }
  back(){
this._location.back();
  }
   apply(pdfUrl:string) {
    const url =
      'https://www.rrbapply.gov.in/#/auth/landing';
    this.iab.create(url);
  }
}
