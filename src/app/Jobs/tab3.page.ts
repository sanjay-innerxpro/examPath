import { Component, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonIcon, IonText } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { NgFor, NgStyle } from '@angular/common';
import { NavigationExtras, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SearchPipePipe } from '../services/search-pipe-pipe';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonText, 
    IonIcon,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    ExploreContainerComponent,
    NgFor,
    NgStyle,
    FormsModule,
    SearchPipePipe
],
})
export class Tab3Page {
  router=inject(Router);
   query:any;
  jobList = [
    {
      titile: 'SSC CHSL 2025',
      post: 'LDC / DEO',
      qualification: '12th Pass',
      ageBand: '18–27 Years',
      lastDate: '10 Mar 2025',
      link: '',
    },
    {
      titile: 'Railway Group D 2025',
      post: 'Track Maintainer / Helper',
      qualification: '10th Pass / ITI',
      ageBand: '18–33 Years',
      lastDate: '18 Apr 2025',
      link: '',
    },
     {
      titile: 'Railway Group D 2025',
      post: 'Track Maintainer / Helper',
      qualification: '10th Pass / ITI',
      ageBand: '18–33 Years',
      lastDate: '18 Apr 2025',
      link: '',
    },
     {
      titile: 'Railway Group D 2025',
      post: 'Track Maintainer / Helper',
      qualification: '10th Pass / ITI',
      ageBand: '18–33 Years',
      lastDate: '18 Apr 2025',
      link: '',
    },
     {
      titile: 'Railway Group D 2025',
      post: 'Track Maintainer / Helper',
      qualification: '10th Pass / ITI',
      ageBand: '18–33 Years',
      lastDate: '18 Apr 2025',
      link: '',
    },
  ];
  constructor() {}
  jobDetials(details:any){
    let navigation:NavigationExtras={state:{jobDetails:details}};
    this.router.navigate(['/jobDetials'],navigation);
  }
}
